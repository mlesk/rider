/**
 * Ride state: energy, coins and the flow combo. Each obstacle passed cleanly raises the coin multiplier (up to x5);
 * clipping one, splashing into a creek or bogging down in mud resets it.
 */
export class Run {
  constructor(toast) {
    this.toast = toast;
    this.el = { bat: document.getElementById('m-bat'), coins: document.getElementById('m-coins'), combo: document.getElementById('m-combo') };
    this.reset();
  }

  reset() { this.score = 0; this.bat = 1; this.coins = 0; this.cells = 0; this.cleans = 0; this.drain = this.drain || 1; this.cap = 1; this.mult = 1; this._w = 0; this._shown = ''; this._draw(); }

  breakCombo(msg) {
    if (this.mult > 1 && msg !== false) this.toast(msg || 'Combo lost');
    this.mult = 1; this._draw();
  }

  _clean(o) {
    this.mult = Math.min(5, this.mult + 1); this.cleans++;
    const name = { kicker: 'Big air', gap: 'Threaded it', creek: 'Cleared the creek', mud: 'Dodged the mud', tree: 'Over the tree', boulder: 'Beat the rockfall' }[o.kind];
    this.toast(`${name}!  x${this.mult}`);
    const c = this.el.combo; if (c) { c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop'); }
  }

  update(dt, player, world, audio, started) {
    if (!started || !world) return;
    const f = world.field, p = player.pos;
    this.bat = Math.max(0, this.bat - dt * this.drain * (0.0006 + 0.00035 * player.speed) * (1 + 1.2 * Math.max(0, player.speed - 15.7) / 6.7));   // pushing to 50 mph burns the pack
    world.collect(p.x, p.y, p.z, (kind, pk) => {
      this.fx?.(kind, pk);
      if (kind === 'coin') { this.coins += this.mult; audio.coin?.(); return; }
      audio.pickup?.(); this.cells++; this.bat = Math.min(1, this.bat + 0.4); this.toast('Energy +40%');
    });
    // mud drags at the tyres wherever it lies
    const mud = player.grounded ? f.mudAt(p.x, p.z) : 0;
    if (mud > 0.35) { const k = Math.exp(-0.55 * mud * dt); player.vel.x *= k; player.vel.z *= k; player.rough = Math.max(player.rough || 0, 1); }
    if (world.obstacles) for (const o of world.obstacles.near(p.x, p.z)) {
      const al = (p.x - o.x) * o.tx + (p.z - o.z) * o.tz, lat = Math.abs(-(p.x - o.x) * o.tz + (p.z - o.z) * o.tx);
      const on = lat < o.half + 5;
      if (on && Math.abs(al) < 6 && p.y - f.height(p.x, p.z) > 0.5) o.air = true;
      if (o.kind === 'mud' && on && !o.dirty && mud > 0.35) { o.dirty = true; this.breakCombo('Bogged in mud'); audio.splash?.(0.4); }
      if (o.kind === 'creek' && on && !o.dirty && Math.abs(al) < 2.0 && player.grounded) {
        o.dirty = true; audio.splash?.(1); this.fx?.('splash', { x: p.x - Math.sin(player.yaw) * 1.2, y: p.y + 0.3, z: p.z - Math.cos(player.yaw) * 1.2 }); player.trauma = Math.min(1, (player.trauma || 0) + 0.5); player.vel.x *= 0.45; player.vel.z *= 0.45; player.wobble = 1;
        this.bat = Math.max(0, this.bat - 0.08); this.breakCombo(false); this.toast('Splash!  -8% energy');
      }
      // scored once you're through and clear of the landing: entered on one side, now well past on the other
      if (o.entry == null && on && Math.abs(al) < 14) o.entry = Math.sign(al) || 1;
      const exitD = o.kind === 'kicker' ? 9 : o.kind === 'creek' || o.kind === 'mud' ? 6 : 2.5;
      if (o.entry != null && !o.done && on && Math.sign(al) === -o.entry && Math.abs(al) > exitD) {
        o.done = true;
        if (!o.hit && !o.dirty && (o.kind !== 'kicker' || o.air)) this._clean(o);
      }
      if (!on || Math.abs(al) > 30) { if (!o.done) o.entry = null; }
    }
    this.cap = this.bat > 0.001 ? 1 : 0.3;
    if (this.bat < 0.2 && !this._w) { this._w = 1; this.toast(this.bat <= 0.001 ? 'Battery flat - grab an energy cell' : 'Energy low'); }
    else if (this.bat > 0.3) this._w = 0;
    this._draw();
  }

  _draw() {
    const key = `${Math.round(this.bat * 100)}|${this.coins}|${this.mult}|${this.score}|${this.showScore}`;
    if (key === this._shown) return; this._shown = key;
    if (this.el.bat) { this.el.bat.firstChild.style.width = `${Math.round(this.bat * 100)}%`; this.el.bat.classList.toggle('low', this.bat < 0.2); }
    if (this.el.coins) this.el.coins.textContent = this.coins;
    const sc = document.getElementById('m-score'); if (sc) { sc.style.display = this.showScore ? '' : 'none'; sc.textContent = `★ ${this.score}`; sc.classList.toggle('neg', this.score < 0); }
    if (this.el.combo) { this.el.combo.textContent = this.mult > 1 ? `x${this.mult}` : ''; }
  }
}
