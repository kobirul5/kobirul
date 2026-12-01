// @ts-nocheck
import { useEffect } from 'react';

const useCanvasCursor = () => {
  function n(e: { phase?: number; offset?: number; frequency?: number; amplitude?: number }) {
    this.init(e || {});
  }
  n.prototype = {
    init: function (e: { phase?: number; offset?: number; frequency?: number; amplitude?: number }) {
      this.phase = e.phase || 0;
      this.offset = e.offset || 0;
      this.frequency = e.frequency || 0.001;
      this.amplitude = e.amplitude || 1;
    },
    update: function () {
      return (
        (this.phase += this.frequency),
        (e = this.offset + Math.sin(this.phase) * this.amplitude)
      );
    },
    value: function () {
      return e;
    },
  };
  function Line(e: { spring: number }) {
    this.init(e || {});
  }
  Line.prototype = {
    init: function (e: { spring: number }) {
      this.spring = e.spring + 0.1 * Math.random() - 0.02;
      this.friction = E.friction + 0.01 * Math.random() - 0.002;
      this.nodes = [];
      for (var t, n = 0; n < E.size; n++) {
        t = new Node();
        t.x = pos.x;
        t.y = pos.y;
        this.nodes.push(t);
      }
    },
    update: function () {
      var e = this.spring,
        t = this.nodes[0];
      t.vx += (pos.x - t.x) * e;
      t.vy += (pos.y - t.y) * e;
      for (var n, i = 0, a = this.nodes.length; i < a; i++)
        (t = this.nodes[i]),
          0 < i &&
            ((n = this.nodes[i - 1]),
            (t.vx += (n.x - t.x) * e),
            (t.vy += (n.y - t.y) * e),
            (t.vx += n.vx * E.dampening),
            (t.vy += n.vy * E.dampening)),
          (t.vx *= this.friction),
          (t.vy *= this.friction),
          (t.x += t.vx),
          (t.y += t.vy),
          (e *= E.tension);
    },
    draw: function () {
      var e,
        t,
        n = this.nodes[0].x,
        i = this.nodes[0].y;
      ctx.beginPath();
      ctx.moveTo(n, i);
      for (var a = 1, o = this.nodes.length - 2; a < o; a++) {
        e = this.nodes[a];
        t = this.nodes[a + 1];
        n = 0.5 * (e.x + t.x);
        i = 0.5 * (e.y + t.y);
        ctx.quadraticCurveTo(e.x, e.y, n, i);
      }
      e = this.nodes[a];
      t = this.nodes[a + 1];
      ctx.quadraticCurveTo(e.x, e.y, t.x, t.y);
      ctx.stroke();
      ctx.closePath();
    },
  };
  let activeTouchMoveHandler: ((e: MouseEvent | TouchEvent) => void) | null = null;
  let activeTouchStartHandler: ((e: TouchEvent) => void) | null = null;
  let idleFrames = 0;

  function onMousemove(e: MouseEvent | TouchEvent) {
    function o() {
      lines = [];
      for (var e = 0; e < E.trails; e++)
        lines.push(new Line({ spring: 0.4 + (e / E.trails) * 0.025 }));
    }
    function c(e: MouseEvent | TouchEvent) {
      if ('touches' in e && e.touches.length) {
        pos.x = (e as TouchEvent).touches[0].clientX;
        pos.y = (e as TouchEvent).touches[0].clientY;
      } else if ('clientX' in e) {
        pos.x = (e as MouseEvent).clientX;
        pos.y = (e as MouseEvent).clientY;
      }
      idleFrames = 0;
      if (ctx && !ctx.running) {
        ctx.running = true;
        render();
      }
    }
    function l(e: TouchEvent) {
      if (1 == e.touches.length) {
        pos.x = e.touches[0].clientX;
        pos.y = e.touches[0].clientY;
        idleFrames = 0;
        if (ctx && !ctx.running) {
          ctx.running = true;
          render();
        }
      }
    }
    activeTouchMoveHandler = c;
    activeTouchStartHandler = l;
    document.removeEventListener('mousemove', onMousemove);
    document.removeEventListener('touchstart', onMousemove);
    document.addEventListener('mousemove', c, { passive: true });
    document.addEventListener('touchmove', c, { passive: true });
    document.addEventListener('touchstart', l, { passive: true });
    c(e);
    o();
    if (ctx) {
      ctx.running = true;
      render();
    }
  }
  function render() {
    if (ctx && ctx.running) {
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = 'hsla(' + Math.round(f.update()) + ',50%,50%,0.2)';
      ctx.lineWidth = 1;
      for (var e, t = 0; t < E.trails; t++) {
        (e = lines[t]).update();
        e.draw();
      }
      ctx.frame++;
      const tail = lines[0]?.nodes[lines[0].nodes.length - 1];
      if (
        tail &&
        Math.abs(tail.x - pos.x) < 0.25 &&
        Math.abs(tail.y - pos.y) < 0.25 &&
        Math.abs(tail.vx) < 0.05 &&
        Math.abs(tail.vy) < 0.05
      ) {
        idleFrames++;
      } else {
        idleFrames = 0;
      }
      if (idleFrames > 20) {
        ctx.running = false;
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        return;
      }
      window.requestAnimationFrame(render);
    }
  }
  function resizeCanvas() {
    ctx.canvas.width = window.innerWidth - 20;
    ctx.canvas.height = window.innerHeight;
  }
  var ctx: any,
    f: any,
    e = 0,
    pos: { x: number; y: number } = { x: 0, y: 0 },
    lines: any[] = [],
    E = {
      debug: true,
      friction: 0.5,
      trails: 20,
      size: 50,
      dampening: 0.25,
      tension: 0.98,
    };
  function Node() {
    this.x = 0;
    this.y = 0;
    this.vy = 0;
    this.vx = 0;
  }
  const onFocus = () => {
    if (ctx && !ctx.running && lines.length > 0) {
      ctx.running = true;
      render();
    }
  };
  const onBlur = () => {
    if (ctx) ctx.running = false;
  };
  const renderCanvas = function () {
    const canvas = document.getElementById('canvas') as HTMLCanvasElement;
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.running = false;
    ctx.frame = 1;
    f = new n({
      phase: Math.random() * 2 * Math.PI,
      amplitude: 85,
      frequency: 0.0015,
      offset: 285,
    });
    document.addEventListener('mousemove', onMousemove, { passive: true });
    document.addEventListener('touchstart', onMousemove, { passive: true });
    document.body.addEventListener('orientationchange', resizeCanvas);
    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener('focus', onFocus);
    window.addEventListener('blur', onBlur);
    resizeCanvas();
  };
  useEffect(() => {
    renderCanvas();
    return () => {
      if (ctx) ctx.running = false;
      document.removeEventListener('mousemove', onMousemove);
      document.removeEventListener('touchstart', onMousemove);
      if (activeTouchMoveHandler) {
        document.removeEventListener('mousemove', activeTouchMoveHandler);
        document.removeEventListener('touchmove', activeTouchMoveHandler);
      }
      if (activeTouchStartHandler) {
        document.removeEventListener('touchstart', activeTouchStartHandler);
      }
      document.body.removeEventListener('orientationchange', resizeCanvas);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('blur', onBlur);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
};

export default useCanvasCursor;
