function getDb() {
  return wx.cloud.database();
}

function getCollection(name) {
  return getDb().collection(name);
}

function byCreatedAt(collection) {
  return collection.orderBy("createdAt", "desc");
}

async function fetchList(name, where = {}, order = true) {
  const collection = getCollection(name).where(where);
  const result = order ? await byCreatedAt(collection).get() : await collection.get();
  return result.data || [];
}

async function fetchOne(name, where = {}) {
  const result = await getCollection(name).where(where).limit(1).get();
  return result.data[0] || null;
}

async function count(name, where = {}) {
  const result = await getCollection(name).where(where).count();
  return result.total || 0;
}

module.exports = {
  getDb,
  getCollection,
  fetchList,
  fetchOne,
  count,
};
