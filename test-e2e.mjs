import { chromium } from 'playwright'
import http from 'http'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const distDir = path.join(__dirname, 'dist')

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
}

function startServer(port = 4173) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let reqPath = req.url.split('?')[0]
      if (reqPath === '/' || !path.extname(reqPath)) {
        reqPath = '/index.html'
      }
      const filePath = path.join(distDir, reqPath)
      const ext = path.extname(filePath).toLowerCase()
      const contentType = mimeTypes[ext] || 'application/octet-stream'

      fs.readFile(filePath, (err, content) => {
        if (err) {
          if (err.code === 'ENOENT') {
            fs.readFile(path.join(distDir, 'index.html'), (e, indexContent) => {
              res.writeHead(200, { 'Content-Type': 'text/html' })
              res.end(indexContent)
            })
          } else {
            res.writeHead(500)
            res.end('Server Error')
          }
        } else {
          res.writeHead(200, { 'Content-Type': contentType })
          res.end(content)
        }
      })
    })

    server.listen(port, () => {
      console.log(`✓ Local server running on http://localhost:${port}`)
      resolve(server)
    })
  })
}

async function runTests() {
  const server = await startServer(4173)
  const browser = await chromium.launch({ channel: 'chrome', headless: true })
  const url = 'http://localhost:4173'
  let hasErrors = false

  try {
    console.log('\n--- 1. DESKTOP VIEWPORT TEST (1440x900) ---')
    const desktopPage = await browser.newPage({ viewport: { width: 1440, height: 900 } })

    desktopPage.on('console', (msg) => {
      if (msg.type() === 'error') {
        console.error('❌ Browser console error:', msg.text())
        hasErrors = true
      }
    })

    await desktopPage.goto(url, { waitUntil: 'load' })
    const title = await desktopPage.title()
    console.log('✓ Page Title:', title)

    // Wait for OpeningShutter animation (~2.2s)
    await desktopPage.waitForTimeout(2400)

    const heroVisible = await desktopPage.locator('#hero').isVisible()
    const worksVisible = await desktopPage.locator('#works').isVisible()
    const approachVisible = await desktopPage.locator('#approach').isVisible()
    const contactVisible = await desktopPage.locator('#contact').isVisible()
    console.log(`✓ Sections mounted: hero=${heroVisible}, works=${worksVisible}, approach=${approachVisible}, contact=${contactVisible}`)
    if (!heroVisible || !worksVisible || !approachVisible || !contactVisible) hasErrors = true

    // Scroll down to trigger FloatingNav & ScrollTrigger reveals
    await desktopPage.evaluate(() => window.scrollTo(0, 750))
    await desktopPage.waitForTimeout(600)
    const menuBtn = desktopPage.locator('button[aria-label="Open navigation menu"]')
    const menuVisible = await menuBtn.isVisible()
    console.log(`✓ Floating magnetic menu button revealed on scroll: ${menuVisible}`)

    // Open & close curved navigation drawer
    await menuBtn.click()
    await desktopPage.waitForTimeout(800)
    const drawerVisible = await desktopPage.locator('aside[aria-label="Navigation Drawer"]').isVisible()
    console.log(`✓ Curved navigation drawer opened: ${drawerVisible}`)
    await desktopPage.locator('button[aria-label="Close navigation menu"]').click()
    await desktopPage.waitForTimeout(600)

    // Hover & click RepoDetective to test Split-Shutter Case Study
    const repoRow = desktopPage.locator('button:has-text("RepoDetective")').first()
    await repoRow.hover()
    await desktopPage.waitForTimeout(300)
    await repoRow.click()
    await desktopPage.waitForSelector('[role="dialog"][aria-label="RepoDetective Case Study"]')
    await desktopPage.waitForTimeout(900)
    const liveLink = await desktopPage.locator('a[href="https://repodetective-two.vercel.app"]').count()
    console.log(`✓ Split-Shutter Case Study opened with verified Vercel link: ${liveLink > 0}`)
    await desktopPage.locator('button:has-text("Back to Works")').click()
    await desktopPage.waitForTimeout(300)

    // Test Copy Email in Footer
    await desktopPage.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await desktopPage.waitForTimeout(500)
    await desktopPage.locator('button:has-text("sharonsunugeorge060904@gmail.com")').click()
    const copiedVisible = await desktopPage.locator('text=Email Copied').isVisible()
    console.log(`✓ Footer copy email button feedback: ${copiedVisible}`)

    await desktopPage.close()

    console.log('\n--- 2. TABLET VIEWPORT TEST (768x1024) ---')
    const tabletPage = await browser.newPage({ viewport: { width: 768, height: 1024 } })
    await tabletPage.goto(url, { waitUntil: 'load' })
    await tabletPage.waitForTimeout(2300)
    const tabletOverflow = await tabletPage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    console.log(`✓ Tablet horizontal overflow check (false is pass): ${tabletOverflow}`)
    if (tabletOverflow) hasErrors = true
    await tabletPage.close()

    console.log('\n--- 3. MOBILE VIEWPORT TEST (375x667) ---')
    const mobilePage = await browser.newPage({ viewport: { width: 375, height: 667 } })
    await mobilePage.goto(url, { waitUntil: 'load' })
    await mobilePage.waitForTimeout(2300)
    const mobileOverflow = await mobilePage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    const mobilePreviews = await mobilePage.locator('#works article .md\\:hidden').count()
    console.log(`✓ Mobile overflow: ${mobileOverflow}, inline project visual plates: ${mobilePreviews}`)
    if (mobileOverflow || mobilePreviews !== 3) hasErrors = true
    await mobilePage.close()

    console.log('\n========================================')
    if (hasErrors) {
      console.error('❌ Verification encountered issues!')
      process.exitCode = 1
    } else {
      console.log('✅ ALL DIRECTION 3 E2E TESTS PASSED CLEANLY!')
    }
  } catch (err) {
    console.error('❌ Test failed with exception:', err)
    process.exitCode = 1
  } finally {
    await browser.close()
    server.close()
  }
}

runTests()
