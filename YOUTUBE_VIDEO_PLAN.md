# SmartCarry — YouTube Video Generation Plan (Free & Easy Workflow)

A practical playbook to create **Video #1 (15-second YouTube Short / Reel)** and **Video #2 (40-second main YouTube product pitch)** without needing any backend or paid API on your website.

---

## 1. Where to Generate & Edit

| Step | Tool | What It Is Best For | Free Tier Notes |
| :--- | :--- | :--- | :--- |
| **Product reference photos** | Your phone camera or screenshots cropped from Slides 1 & 6 of your SmartCarry PDF | Keeps the exact black bag, thermal pod, and logo consistent across AI shots | Free |
| **Cinematic product B-roll** | **Google Flow (Veo)** | Best lighting, realistic fabric/bottle physics, crisp `9:16` vertical Shorts clips | Recurring free daily credit allowance (may queue at peak times) |
| **Human movement & flips** | **Kling AI** | Natural hands packing groceries and flipping SmartCarry onto shoulders | ~66 daily free credits refresh (watermark on free exports) |
| **One sleek hero zoom** | **Runway (Gen-4)** | Precise image-to-video camera pans for a standout hero clip | ~125 one-time starter credits (no monthly refill) |
| **Backup daily tests** | **PixVerse** | Extra test prompts if you hit daily caps elsewhere | Bonus + recurring daily free credits |
| **Editing, captions & audio** | **CapCut** (Desktop or Mobile) | Stitching short clips, bold captions, music, your voiceover, ₹599 end card | Free basic export with **no watermark** |

> **Tip:** Generate separate **4–6 second clips** instead of one giant 15-second prompt. It saves credits, lets you re-roll just one scene if needed, and makes your edit feel fast and punchy.

---

## 2. Video #1: 15-Second YouTube Short / Instagram Reel (`9:16` Vertical)

- **Export:** `1080 × 1920`, `30fps`, `.mp4`
- **Title idea:** `SmartCarry: One Bag. Zero Crushed Bread. (₹599 Launch) #Shorts`

### Beat 1 (`0–3s`) — Relatable Floppy Tote Fail
- **Where:** Kling AI or Google Flow (Veo)
- **Prompt:**
  > Vertical 9:16 candid handheld video at a bright Indian supermarket checkout counter. A cheap thin cloth tote bag suddenly flops over and collapses; a loaf of sliced bread gets squished and a milk bottle rolls toward the edge. Natural daylight, realistic motion, 24fps.
- **Voiceover / Text:** *"Tired of crushed bread? Normal tote bags? Total chaos."*

### Beat 2 (`3–7s`) — SmartCarry Stands Upright
- **Where:** Google Flow (Veo) or Runway using **Image-to-Video** with your Slide 6 open-bag photo
- **Prompt:**
  > Vertical 9:16 crisp commercial shot. A sleek matte black box-structured grocery bag stands rigidly upright on a clean white counter with zero sagging. Camera smoothly tilts down showing a silver insulated foil thermal pod holding cold milk on the left, tidy center dividers with bread, and two bottles standing upright in side sleeves. Soft studio light.
- **On-screen text:** `Box frame · Thermal pod · Bottle sleeves`

### Beat 3 (`7–11s`) — Flips to Backpack (Hands-Free)
- **Where:** Kling AI
- **Prompt:**
  > Vertical 9:16 lifestyle clip outdoors outside a sunlit modern apartment building in India. A smiling shopper pulls padded backpack straps from the back of a structured matte black grocery bag, wears it comfortably on both shoulders, and walks away hands-free holding just their phone. Smooth tracking shot.
- **Voiceover / Text:** *"Flip the straps and walk home hands-free."*

### Beat 4 (`11–15s`) — Launch Deal End Card
- **Where:** Build directly in **CapCut** (saves AI credits and keeps text razor-sharp!)
- **Visual:** Hero SmartCarry photo with slow zoom (`100% → 108%`)
- **Text:** **SmartCarry — ₹599 Launch Deal** / *First 50 Buyers Only · Order link in description*

---

## 3. Video #2: 40-Second Main YouTube Product Pitch (`16:9` Widescreen)

- **Export:** `1920 × 1080`, `30fps`, `.mp4`
- **Title idea:** `SmartCarry — The All-in-One Grocery Tote That Flips Into a Backpack (₹599 Launch)`

1. **`0:00–0:05` Hook:** Floppy tote collapse shot (`16:9` version).
2. **`0:05–0:15` Why Normal Totes Fail:** Fast text cards over B-roll (*They collapse at checkout · Cold mixes with dry · Thin straps kill your hands*).
3. **`0:15–0:30` SmartCarry's 4 Fixes:** Four `3–4s` clips showing:
   - Box-Structured Frame
   - Zip-Out Thermal Pod
   - Upright Bottle Sleeves
   - Stowable Backpack Straps
4. **`0:30–0:36` Competition Verdict:** Clean graphic slide (*Floppy Totes · Heavy Crates · Separate Coolers → SmartCarry: One bag wins*).
5. **`0:36–0:42` Offer & CTA:** *"Upgrade your ₹150 tote before your next milk run. ₹599 launch deal for the first 50 buyers — link in the description."*

---

## 4. YouTube Upload & Website Embed Checklist

1. Record your own voiceover on your phone in a quiet room (much more authentic than robotic AI voices!).
2. Keep background music subtle around `-18 dB`.
3. Put your **GitHub Pages URL** on line 1 of the YouTube description.
4. Mention `"Give ₹100, Get ₹100"` referral ordering and WhatsApp/Instagram orders.
5. Copy the **YouTube video ID** (the characters after `v=` or `shorts/`).
6. Paste it into `youtubeVideoId` inside `src/config/siteConfig.ts` (or in `smartcarry-static.html` / `index.html`), push to GitHub, and your website automatically shows the live embedded player.
