/**
 * ads.txt for transparent ad inventory.
 * Add your AdSense (or other network) line when you have a publisher ID.
 * See: https://support.google.com/adsense/answer/7532444
 */
export function GET() {
  const line = process.env.ADS_TXT_LINE;
  const body = line && line.trim() ? line.trim() + "\n" : "# Add ADS_TXT_LINE in .env with your AdSense line\n";
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
