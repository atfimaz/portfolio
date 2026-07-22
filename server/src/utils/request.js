function getRequestBaseUrl(req) {
  const protocol =
    req.get("x-forwarded-proto")?.split(",")[0]?.trim() || req.protocol;
  return `${protocol}://${req.get("host")}`;
}

module.exports = {
  getRequestBaseUrl,
};
