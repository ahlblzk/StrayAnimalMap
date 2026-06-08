insert into admins (username, display_name, password_hash, role)
values ('admin', '运营管理员', 'replace-with-hash', 'super_admin')
on conflict (username) do nothing;

insert into users (openid, nickname, avatar_url, phone, city, verified, status)
values
  ('seed-openid-linxia', '林夏', null, null, '杭州', true, 'active'),
  ('seed-openid-afeng', '阿风', null, null, '杭州', true, 'active'),
  ('seed-openid-mia', 'Mia', null, null, '杭州', true, 'active')
on conflict (openid) do nothing;

insert into animals (code, name, species, trait, status, urgency, description, location_name, latitude, longitude, sightings_count, followers_count, tasks_count, created_by)
values
  ('AN-001', '小橙', '猫', '左耳缺口', 'verified', 'normal', '固定投喂点附近活动，状态稳定。', '青龙桥附近', 30.2744200, 120.1551800, 14, 32, 1, (select id from users where openid = 'seed-openid-linxia')),
  ('AN-002', '小白', '狗', '后腿轻微跛行', 'urgent', 'urgent', '需要转运和笼具支持。', '城西桥下辅路', 30.2793600, 120.1459200, 7, 18, 2, (select id from users where openid = 'seed-openid-linxia')),
  ('AN-003', '墨点', '猫', '奶牛色', 'stable', 'stable', '已绝育，投喂点维护正常。', '桂花公园东门', 30.2678100, 120.1640200, 19, 21, 0, (select id from users where openid = 'seed-openid-afeng'))
on conflict (code) do nothing;

insert into reports (code, reporter_user_id, reporter_name, title, species, trait, detail, location_name, latitude, longitude, status)
values
  ('RP-001', (select id from users where openid = 'seed-openid-linxia'), '林夏', '城西桥下发现跛行犬', '狗', '后腿轻微跛行', '需要尽快复核并派车。', '城西桥下辅路', 30.2793600, 120.1459200, 'pending'),
  ('RP-002', (select id from users where openid = 'seed-openid-afeng'), '阿风', '青龙桥投喂点新增猫粮桶', '猫', '投喂点维护', '已同步到投喂点地图。', '青龙桥附近', 30.2744200, 120.1551800, 'approved')
on conflict (code) do nothing;

insert into animal_sightings (animal_id, reporter_user_id, note, location_name, latitude, longitude)
values
  ((select id from animals where code = 'AN-001'), (select id from users where openid = 'seed-openid-linxia'), '傍晚仍在固定投喂点附近。', '青龙桥附近', 30.2744200, 120.1551800),
  ((select id from animals where code = 'AN-002'), (select id from users where openid = 'seed-openid-afeng'), '行动缓慢，建议转运。', '城西桥下辅路', 30.2793600, 120.1459200);

insert into rescue_tasks (animal_id, title, priority, status, assignee_user_id, due_at, created_by)
values
  ((select id from animals where code = 'AN-002'), '小白现场转运', 'urgent', 'doing', (select id from users where openid = 'seed-openid-linxia'), now() + interval '6 hours', (select id from admins where username = 'admin')),
  ((select id from animals where code = 'AN-001'), '补充投喂点清水', 'normal', 'open', null, now() + interval '8 hours', (select id from admins where username = 'admin')),
  ((select id from animals where code = 'AN-001'), '小橙体外驱虫回执', 'normal', 'done', (select id from users where openid = 'seed-openid-afeng'), now() - interval '1 day', (select id from admins where username = 'admin'));

insert into community_posts (animal_id, task_id, author_user_id, kind, title, body, status)
values
  ((select id from animals where code = 'AN-001'), null, (select id from users where openid = 'seed-openid-afeng'), '投喂点', '青龙桥投喂点已更换防雨箱', '志愿者上传了新的现场照片，周边线索稳定。', 'published'),
  ((select id from animals where code = 'AN-002'), null, (select id from users where openid = 'seed-openid-linxia'), '回执', '小白转运已提交回执', '任务完成状态已同步给管理端。', 'published');
