import { readFileSync } from 'node:fs'

const pdf = '김정래_이력서.pdf'
const disposition = 'attachment; filename="Jeongrae-Kim-Resume.pdf"'

export default {
  publicDir: false,
  plugins: [{
    name: 'resume-download',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url.split('?')[0] !== '/pdf') return next()
        const data = readFileSync(pdf)
        res.writeHead(200, {
          'Content-Type': 'application/pdf',
          'Content-Disposition': disposition,
          'Content-Length': data.length
        })
        res.end(data)
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'jeongrae.pdf', source: readFileSync(pdf) })
    }
  }]
}
