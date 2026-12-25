# Packs the daily weather of the archive (out/era/y*.json) into one small file for the page: seven bytes for each day since 1 January 1940.
import json, glob, base64, datetime, sys
days = {}
for f in sorted(glob.glob('out/era/y*.json')):
    d = json.load(open(f))['daily']
    for i, t in enumerate(d['time']): days[t] = {k: v[i] for k, v in d.items()}
a, out, miss = datetime.date(1940, 1, 1), bytearray(), 0
last = datetime.date.fromisoformat(max(days)); n = (last - a).days + 1; prev = None
c = lambda x: max(0, min(255, round(x)))
for i in range(n):
    x = days.get((a + datetime.timedelta(i)).isoformat())
    if x is None or any(x[k] is None for k in ('temperature_2m_mean', 'temperature_2m_max', 'temperature_2m_min')): miss += 1; x = prev
    z = lambda k, v=0: v if x[k] is None else x[k]
    out += bytes([c((x['temperature_2m_mean'] + 45) * 2), c((x['temperature_2m_max'] + 45) * 2), c((x['temperature_2m_min'] + 45) * 2), c(z('snowfall_sum') * 4), c(z('precipitation_sum') ** .5 * 20), c(z('cloud_cover_mean', 50)), c(z('wind_speed_10m_max', 10))]); prev = x
open('dist/weather.js', 'w').write('window.WEATHER_DAYS="' + base64.b64encode(bytes(out)).decode() + '"\n')
print(n, 'days up to', last, 'missing', miss, 'bytes', len(out))
