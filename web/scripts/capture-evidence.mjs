import { mkdir, unlink } from 'node:fs/promises'
import path from 'node:path'
import { chromium } from 'playwright'

const baseUrl = process.env.EVIDENCE_BASE_URL ?? 'http://127.0.0.1:8790'
const outputDir = path.resolve('../docs/evidence')
await mkdir(outputDir, { recursive: true })

const browser = await chromium.launch({ channel: process.env.PW_BROWSER_CHANNEL ?? 'msedge', headless: true })
try {
  const desktop = await browser.newPage({ viewport: { width: 1440, height: 960 }, deviceScaleFactor: 1 })
  await desktop.goto(baseUrl, { waitUntil: 'networkidle' })
  await desktop.screenshot({ path: path.join(outputDir, 'modelmeter-desktop.png'), fullPage: true })
  await desktop.getByRole('button', { name: /analyze savings/i }).click()
  await desktop.getByRole('heading', { name: 'Where savings come from' }).waitFor()
  await desktop.screenshot({ path: path.join(outputDir, 'modelmeter-results.png'), fullPage: true })

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true })
  await mobile.goto(baseUrl, { waitUntil: 'networkidle' })
  await mobile.getByRole('button', { name: /analyze savings/i }).click()
  await mobile.getByRole('heading', { name: 'Where savings come from' }).waitFor()
  await mobile.screenshot({ path: path.join(outputDir, 'modelmeter-mobile.png'), fullPage: true })

  const videoContext = await browser.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir: outputDir, size: { width: 1280, height: 720 } } })
  const videoPage = await videoContext.newPage()
  await videoPage.goto(baseUrl, { waitUntil: 'networkidle' })
  await videoPage.waitForTimeout(1200)
  await videoPage.getByRole('button', { name: /analyze savings/i }).click()
  await videoPage.getByRole('heading', { name: 'Where savings come from' }).waitFor()
  await videoPage.waitForTimeout(1800)
  await videoPage.getByRole('button', { name: /copy share link/i }).click()
  await videoPage.waitForTimeout(1800)
  const video = videoPage.video()
  await videoContext.close()
  if (video) {
    const temporaryVideo = await video.path()
    await video.saveAs(path.join(outputDir, 'modelmeter-demo.webm'))
    await unlink(temporaryVideo)
  }
} finally {
  await browser.close()
}

console.log(`Captured desktop, results, mobile, and demo evidence in ${outputDir}`)
