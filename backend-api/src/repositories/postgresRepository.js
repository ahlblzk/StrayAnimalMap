import pg from "pg";

const { Pool } = pg;
const nextCode = (prefix) => `${prefix}-${Date.now().toString(36).toUpperCase()}`;

const mapAnimal = (row) => ({
  id: row.code,
  databaseId: row.id,
  name: row.name,
  species: row.species,
  trait: row.trait,
  status: row.status,
  urgency: row.urgency,
  location: row.location_name,
  latitude: Number(row.latitude || 0),
  longitude: Number(row.longitude || 0),
  sightings: row.sightings_count,
  followers: row.followers_count,
  tasks: row.tasks_count,
  updatedAt: row.updated_at
});

const mapReport = (row) => ({
  id: row.code,
  databaseId: row.id,
  title: row.title,
  reporter: row.reporter_name || "匿名用户",
  status: row.status,
  createdAt: row.created_at,
  location: row.location_name,
  detail: row.detail,
  reviewNote: row.review_note
});

const mapTask = (row) => ({
  id: `TK-${row.id}`,
  databaseId: row.id,
  animalId: row.animal_code,
  title: row.title,
  status: row.status,
  priority: row.priority,
  assignee: row.assignee_name || "未分配",
  dueAt: row.due_at
});

const mapFeed = (row) => ({
  id: `FD-${row.id}`,
  databaseId: row.id,
  kind: row.kind,
  title: row.title,
  body: row.body,
  status: row.status,
  createdAt: row.created_at
});

const mapUser = (row) => ({
  id: `USR-${row.id}`,
  databaseId: row.id,
  name: row.nickname,
  role: row.verified ? "志愿者" : "用户",
  city: row.city,
  verified: row.verified,
  status: row.status
});

export class PostgresRepository {
  constructor(connectionString) {
    this.pool = new Pool({ connectionString });
  }

  async health() {
    await this.pool.query("select 1");
  }

  async dashboard() {
    const [animals, reports, tasks, users] = await Promise.all([
      this.pool.query("select count(*)::int value, count(*) filter (where urgency = 'urgent')::int urgent from animals"),
      this.pool.query("select count(*) filter (where status = 'pending')::int value from reports"),
      this.pool.query("select count(*) filter (where status in ('open','assigned','doing'))::int value from rescue_tasks"),
      this.pool.query("select count(*) filter (where verified)::int value from users")
    ]);
    return {
      stats: [
        { label: "活跃动物", value: animals.rows[0].value, delta: `${animals.rows[0].urgent} urgent` },
        { label: "待审核线索", value: reports.rows[0].value, delta: "review queue" },
        { label: "执行中任务", value: tasks.rows[0].value, delta: "dispatch" },
        { label: "认证志愿者", value: users.rows[0].value, delta: "verified" }
      ],
      urgentAnimals: await this.list("animals", { status: "urgent" }),
      recentTasks: (await this.list("tasks")).slice(0, 4)
    };
  }

  async list(kind, filters = {}) {
    const status = filters.status ? [filters.status] : [];
    const queries = {
      animals: { sql: `select * from animals ${status.length ? "where status = $1" : ""} order by updated_at desc`, map: mapAnimal },
      reports: { sql: `select * from reports ${status.length ? "where status = $1" : ""} order by created_at desc`, map: mapReport },
      tasks: {
        sql: `select t.*, a.code animal_code, u.nickname assignee_name
              from rescue_tasks t join animals a on a.id = t.animal_id
              left join users u on u.id = t.assignee_user_id
              ${status.length ? "where t.status = $1" : ""} order by t.updated_at desc`,
        map: mapTask
      },
      feed: { sql: `select * from community_posts ${status.length ? "where status = $1" : ""} order by created_at desc`, map: mapFeed },
      users: { sql: `select * from users ${status.length ? "where status = $1" : ""} order by updated_at desc`, map: mapUser },
      auditLogs: { sql: "select * from audit_logs order by created_at desc limit 200", map: (row) => row }
    };
    const query = queries[kind];
    if (!query) return [];
    const result = await this.pool.query(query.sql, status);
    let rows = result.rows.map(query.map);
    if (filters.q) {
      const q = String(filters.q).toLowerCase();
      rows = rows.filter((item) => JSON.stringify(item).toLowerCase().includes(q));
    }
    return rows;
  }

  async create(kind, payload, prefix) {
    if (kind === "animals") {
      const result = await this.pool.query(
        `insert into animals (code,name,species,trait,status,urgency,location_name,latitude,longitude,description)
         values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) returning *`,
        [nextCode(prefix), payload.name, payload.species, payload.trait, payload.status || "pending", payload.urgency || "normal", payload.location, payload.latitude, payload.longitude, payload.description]
      );
      return mapAnimal(result.rows[0]);
    }
    if (kind === "reports") {
      const result = await this.pool.query(
        `insert into reports (code,reporter_name,title,species,trait,detail,location_name,latitude,longitude,status)
         values ($1,$2,$3,$4,$5,$6,$7,$8,$9,'pending') returning *`,
        [nextCode(prefix), payload.reporter, payload.title, payload.species, payload.trait, payload.detail, payload.location, payload.latitude, payload.longitude]
      );
      return mapReport(result.rows[0]);
    }
    if (kind === "tasks") {
      const animal = await this.pool.query("select id from animals where code = $1", [payload.animalId]);
      if (!animal.rows[0]) throw new Error("animal_not_found");
      const result = await this.pool.query(
        "insert into rescue_tasks (animal_id,title,priority,status,due_at) values ($1,$2,$3,$4,$5) returning id",
        [animal.rows[0].id, payload.title, payload.priority || "normal", payload.status || "open", payload.dueAt || null]
      );
      const task = await this.pool.query(
        `select t.*, a.code animal_code, u.nickname assignee_name
         from rescue_tasks t
         join animals a on a.id = t.animal_id
         left join users u on u.id = t.assignee_user_id
         where t.id = $1`,
        [result.rows[0].id]
      );
      return task.rows[0] ? mapTask(task.rows[0]) : null;
    }
    throw new Error(`unsupported_create_${kind}`);
  }

  async update(kind, externalId, patch) {
    const definitions = {
      animals: { table: "animals", id: "code", fields: ["name", "species", "trait", "status", "urgency", "location_name"], map: mapAnimal },
      reports: { table: "reports", id: "code", fields: ["status", "review_note"], map: mapReport },
      tasks: { table: "rescue_tasks", id: "id", fields: ["status", "priority", "receipt_text"], map: mapTask },
      feed: { table: "community_posts", id: "id", fields: ["status", "title", "body"], map: mapFeed },
      users: { table: "users", id: "id", fields: ["status", "verified", "city"], map: mapUser }
    };
    const definition = definitions[kind];
    if (!definition) return null;
    const normalized = { ...patch, location_name: patch.location, review_note: patch.reviewNote, receipt_text: patch.receiptText };
    const entries = definition.fields.filter((field) => normalized[field] !== undefined).map((field) => [field, normalized[field]]);
    if (!entries.length) return null;
    const id = definition.id === "id" ? Number(String(externalId).replace(/^[A-Z]+-/, "")) : externalId;
    const sets = entries.map(([field], index) => `${field} = $${index + 1}`).join(", ");
    const values = entries.map(([, value]) => value);
    const result = await this.pool.query(`update ${definition.table} set ${sets} where ${definition.id} = $${values.length + 1} returning *`, [...values, id]);
    if (!result.rows[0]) return null;
    if (kind === "tasks") {
      const task = await this.pool.query(
        `select t.*, a.code animal_code, u.nickname assignee_name
         from rescue_tasks t
         join animals a on a.id = t.animal_id
         left join users u on u.id = t.assignee_user_id
         where t.id = $1`,
        [result.rows[0].id]
      );
      return task.rows[0] ? mapTask(task.rows[0]) : null;
    }
    return definition.map(result.rows[0]);
  }
}
