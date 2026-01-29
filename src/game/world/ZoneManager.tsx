import { useEffect, useMemo, useRef } from 'react';
import { usePlayerStore } from '../player/controls';
import { ZONES, ZoneData } from '../../data/zones';

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function getZoneAtX(x: number, zones: ZoneData[]) {
  const current = zones.find((zone) => x >= zone.xStart && x < zone.xEnd) ?? zones[0];
  const currentIndex = zones.findIndex((zone) => zone.id === current.id);
  const next = zones[currentIndex + 1];
  const transitionWidth = next ? Math.max(next.xStart - current.xEnd, 1) : 1;
  const blend = next ? clamp((x - current.xEnd) / transitionWidth, 0, 1) : 0;
  return { current, next, blend };
}

function ZoneManager() {
  const playerX = usePlayerStore((state) => state.x);
  const lastZoneId = useRef<string | null>(null);

  const zoneState = useMemo(() => getZoneAtX(playerX, ZONES), [playerX]);

  useEffect(() => {
    if (zoneState.current.id !== lastZoneId.current) {
      lastZoneId.current = zoneState.current.id;
      console.log(`[Zone] ${zoneState.current.id}`, zoneState);
    }
  }, [zoneState]);

  useEffect(() => {
    if (!zoneState.next) return;
    if (zoneState.blend >= 0.99) {
      console.log(`[Zone] entering ${zoneState.next.id}`);
      console.log('[Zone] trigger camp/chest checks');
    }
  }, [zoneState]);

  return null;
}

export default ZoneManager;
