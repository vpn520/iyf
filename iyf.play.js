/*
  IYF.TV 播放接口广告清除脚本
  删除常见广告字段，不破坏正常播放
*/

try {
  let body = $response.body;
  if (!body) { $done({}); }

  let obj = JSON.parse(body);

  // 常见广告字段
  const killKeys = [
    'ad', 'ads', 'adunit', 'advert', 'advertising', 
    'advertisement', 'adList', 'banner', 
    'preRoll', 'midRoll', 'postRoll'
  ];

  function clean(o) {
    if (!o || typeof o !== 'object') return;

    for (let k in o) {
      if (!Object.prototype.hasOwnProperty.call(o, k)) continue;

      const lower = k.toLowerCase();
      if (killKeys.some(key => lower.includes(key))) {
        delete o[k];
        continue;
      }

      if (typeof o[k] === 'object') clean(o[k]);
    }
  }

  clean(obj);

  $done({ body: JSON.stringify(obj) });

} catch (e) {
  $done({});
}
