function formatRelativeTime(value) {
  if (!value) return "";
  const date = typeof value === "string" ? new Date(value) : value;
  const diff = Date.now() - date.getTime();
  const minutes = Math.max(1, Math.round(diff / 60000));
  if (minutes < 60) return `${minutes} 分钟前`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} 小时前`;
  const days = Math.round(hours / 24);
  return `${days} 天前`;
}

function formatCount(count) {
  if (count >= 10000) return `${(count / 10000).toFixed(1)}w`;
  return `${count}`;
}

module.exports = {
  formatRelativeTime,
  formatCount,
};

