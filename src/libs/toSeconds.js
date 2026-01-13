export default function toSeconds(timeStr) {
  if (!timeStr) return 0;

  // 分离出主时间和毫秒部分（支持逗号或点）
  const [main, msPart] = timeStr.split(/[.,]/);
  const [hh, mm, ss] = main.split(':').map(Number);

  const ms = msPart ? Number(msPart) / 1000 : 0;

  return hh * 3600 + mm * 60 + ss + ms;
}
