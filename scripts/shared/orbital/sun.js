import { eciToEcf, ecfToLookAngles, gstime, jday, sunPos } from 'satellite.js';

const KM_PER_AU = 149597870.7;
const DEG = Math.PI / 180;

export function sunElevationDeg(date, lat, lon) {
  const jd = jday(date);
  const { rsun } = sunPos(jd);
  const sunEci = { x: rsun.x * KM_PER_AU, y: rsun.y * KM_PER_AU, z: rsun.z * KM_PER_AU };
  const sunEcf = eciToEcf(sunEci, gstime(jd));
  const look = ecfToLookAngles({ latitude: lat * DEG, longitude: lon * DEG, height: 0 }, sunEcf);
  return look.elevation / DEG;
}
