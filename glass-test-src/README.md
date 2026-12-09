# Glass test page (Liquid Glass UI)

A side-by-side test of [Liquid Glass UI](https://liquidglass.onemorethink.dev) (MIT, copied from
github.com/bilalgursen/liquid-glass at commit 54339a3) against the site's current liquidGL glass.
It is the same page as `index.html`, with the header and About Me panes drawn by `GlassCard`
(`live`, because video and scrolling content move behind them) instead of liquidGL + html2canvas.

The built page is in `../glass-test/` and is served at `/glass-test/`. The live site does not use it.

Rebuild: `npm install && OUT_DIR=../glass-test npm run build`
