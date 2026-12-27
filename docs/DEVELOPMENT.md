# Mchengeti Security Services — development notes

Back to the [project README](../README.md).

A Next.js website for a private security company based in Mandava, Zvishavane. The spelling and M-shield follow the supplied logo proposal.

## Run locally

Use Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open the local address printed by Next.js. Use `npm run build` and `npm start` for a production build.

## Update the client details

The office address, telephone and WhatsApp numbers, motto, control-room hours and published services come from [Mchengeti Security](https://www.mchengeti.co.zw/). The original brief also requested dedicated armed posts and canine services. Their listings invite visitors to confirm availability with the company.

Edit [the company and service data](../lib/company.js) to update contacts, coverage or the catalogue. The catalogue feeds the service dialogs, enquiry dropdown and server validation. Each service ID belongs to a protection group in [SiteContent](../components/SiteContent.js).

Edit the opening text in [Hero](../components/Hero.js), the promise and three stories in [PromiseSection](../components/PromiseSection.js), and the protection groups, coverage and contact copy in [SiteContent](../components/SiteContent.js). The new [lifestyle photographs and prompts](homepage-photography.md) accompany the [homepage review checklist](homepage-review.md).

## Enquiries

The form posts to `/api/enquiries`. The route in [app/api/enquiries/route.js](../app/api/enquiries/route.js) validates the fields and emails each enquiry to the control room through [Resend](https://resend.com). The email's reply-to is the visitor's address, so the team can answer by replying. A successful submission means Resend accepted the email.

### Set up Resend on Vercel

1. Create a Resend account and an API key with sending access at <https://resend.com/api-keys>.
2. In Vercel, open the project → **Settings → Environment Variables** and add:
   - `RESEND_API_KEY`: the key from step 1.
   - `ENQUIRY_TO_EMAIL`: the inbox that should receive enquiries (comma-separate several).
   - `ENQUIRY_FROM_EMAIL` (optional): the sender, such as `Mchengeti Website <enquiries@yourdomain.co.zw>`. The domain must be verified in Resend under **Domains**.
3. Redeploy so the new variables take effect.

Until a domain is verified, leave `ENQUIRY_FROM_EMAIL` unset. Resend then sends from `onboarding@resend.dev`, which only delivers to the email address the Resend account was created with, so set `ENQUIRY_TO_EMAIL` to that address while testing.

If delivery fails, the visitor sees an error asking them to try again, and the reason is logged under the deployment's **Logs** in Vercel. See [.env.example](../.env.example) for all variables.

### Local development

Without `RESEND_API_KEY`, enquiries are saved as JSON files in `.data/enquiries/` (excluded from Git), or in `MCHENGETI_ENQUIRY_DIR` if set. To test email locally, put the variables in `.env.local`.

## Original motion and artwork (archived)

The original homepage used 33 guard frames. The following notes document that earlier design and its sources. The staging homepage uses a static family photograph. The three angle controls also select the front, three-quarter and profile views. Reduced-motion mode keeps the opening pose still and allows manual view selection. The hero, form and service descriptions use locally served assets.

- [React Three Fiber](https://github.com/pmndrs/react-three-fiber) renders the extruded floating glass shield with Three.js.
- [Liquid Glass JS](https://github.com/dashersw/liquid-glass-js) supplies the rim-lighting approach adapted to the shield surface.
- [Scroll World](https://github.com/oso95/scroll-world) supplies the scroll-to-progress and linger curve adapted for the portrait sequence.
- [Liquid Logo](https://github.com/collidingScopes/liquid-logo) informs the edge-weighted metallic highlight on the shield.
- [ShaderGradient](https://github.com/ruucm/shadergradient) supplies the positional three-colour gradient approach used in the glass shader.

Adaptation credits and licences appear in [the third-party notices](../THIRD-PARTY-NOTICES.txt).

The daylight photographs and guard portraits are generated illustrations of the services. The embroidered uniform mark follows the supplied M-shield. The light design pairs the original scroll sequence with residential and commercial settings and a site consultation photograph, drawing on the service organisation of [Guard-Alert](https://www.guardalert.co.zw/) and [Safeguard](https://www.safeguard.co.zw/).

The final guard frames and WebP photographs are in [public/images](../public/images). The built-in ImageGen tool produced the source artwork.

<details>
<summary>Image generation prompts for the light edition</summary>

**Branded guard sequence**

Edit the first reference photo strip; the second image is the exact supplied M-in-a-shield brand emblem, in white on transparent. Preserve all three views of the SAME Zimbabwean guard, same clothing, folded arms, black beret, front / three-quarter / right profile order. This is a registered character turntable for a scroll sequence. Keep the proportions, camera, head height, poses, arrangement and framing of the reference, with clear transparent gaps between each person, and truly transparent surrounding background. Change the uniform embroidery: remove the word SECURITY and replace it with clear cream-white embroidered 'MCHENGETI' in precise, neat uppercase above the breast pocket, in a reasonably bold sans serif. Each of the THREE visible upper-sleeve patches must feature the second reference's M shield in cream-white thread on charcoal twill, with a small legible 'MCHENGETI' rocker underneath the shield so the name remains visible in full side profile. Also place the M-shield as a small silver beret badge. Fit embroidery to the cloth with believable perspective. Slightly relax the warm edge light for beautifully natural neutral daylight for an ivory editorial website. Do not add any typography outside the clothing. All three cutouts must be completely separate and head to hip, no part of any beret cropped. Preserve transparency.

**Service portraits**

Edit reference 1, the three-panel service photography, for an airy light-themed private security website. Reference 2 is the exact Mchengeti M-in-shield logo to embroider on all the uniforms. Keep exactly three equal, square panels sharing the same horizontal edges, no gutters. Left: standing guard in beret in front of commercial gate. Middle: guard with protective vest and cap beside vehicle. Right: canine handler with sitting German shepherd. Widen the framing a little to show face, both shoulders and chest of each; centre head/chest of each subject vertically so they remain visible in a 4:3 crop. Change black and white into sophisticated restrained daylight colour: realistic dark skin, charcoal uniforms, muted greens, creamy white architecture. All three officers wear matching authentic cream-white 'MCHENGETI' name tapes and clearly visible embroidered M-shield from reference 2 on their chest and/or upper sleeve. Keep the exact spelling MCHENGETI. Fine garment texture, natural lighting, authentic Zimbabwean environment. These must be believable individually cropped editorial photographs, not promotional graphics. Absolutely no text external to the uniforms. Landscape 3:1 contact sheet.

**Residential and commercial settings**

Create a diptych of TWO separate landscape architectural photographs, each 3:2, arranged VERTICALLY as two equal horizontal photo panels, no margins, no border, no text. Top half: exterior entrance of a contemporary family home in a leafy Harare suburb, African mid-century modern brick and cream plaster house, warm sandstone boundary wall, slatted timber gate, soft jacaranda blossoms and green trees. Bottom half: a modern light industrial office and warehouse compound in Harare, a striking sawtooth-profile cream metal roof, red-brick buildings with black steel windows, neat driveway, landscaping and bright African daylight. The images illustrate residential and commercial security contexts for a Zimbabwean firm. Photograph the places themselves: no people required, no signage, no logos, no watermarks. Elegant neutral daylight colour grading with pale mineral greens and clay accents, editorial architecture photography, thoughtful asymmetrical compositions. These are two different photographs which will be split for the website. Logo reference is only brand context; do not place it on either building.

**Site consultation**

Photorealistic landscape 3:2 documentary editorial photograph for the enquiry section of an independent private security company based in Mandava, Zvishavane. A Black Zimbabwean woman security supervisor in a neat charcoal short-sleeved uniform warmly talking to a Black male property manager in an ivory linen shirt at a courtyard office entrance, both in three-quarter view leaning naturally over a clipboard as they discuss the site. The officer's upper sleeve and front have the exact small cream-white M-in-shield logo from the supplied reference and the readable embroidered word 'MCHENGETI' across her breast pocket. Focus on natural faces, hands and the professional interaction. Frame waist-up, leaving enough room around them for a landscape crop. Warm daylight, pale green landscaping, soft cream masonry, contemporary Harare, subtle film colour, no weapons, no overlay typography, no watermark. Credible assignment photography rather than posed stock handshake.

**Standing guard portrait inspired by the supplied uniform reference**

The Safeguard photograph provided visual guidance for the cap, collared shirt, sweater and radio. The site uses a generated illustration of a fictional guard. Final asset: [standing-guard-on-duty.webp](../public/images/standing-guard-on-duty.webp).

Create a new photorealistic editorial still for a private security company's standing-guard service card, square composition. First reference is guidance only for realistic Zimbabwean on-duty attire and natural daylight. Create a different fictional Black Zimbabwean woman with a distinct face, short natural twists pulled back, looking slightly off-camera while greeting an arriving visitor at a simple brick office gatehouse in Zvishavane. No other people need be visible. Neat dark charcoal V-neck uniform sweater, light tan collared shirt, plain dark cap with the small cream M-in-a-shield badge from reference two. A legible 'MCHENGETI' embroidered name tape and the same M-shield on her upper chest. Radio clipped at her belt. Waist up, relaxed and alert, hands at her waist, three-quarter stance. Zoom out enough to keep cap and both breast patches within central 75 percent vertically for a landscape card crop. Realistic dark skin in open shade, muted green trees in background. Use an original background, distinct face and company branding. Exclude the Safeguard wordmark, its yellow insignia, personal name tags and ID card text. No overlay text, no promotional graphics.

</details>

<details>
<summary>Service gallery photography prompts</summary>

Generated with the built-in ImageGen tool. Common direction for all seven images follows.

One single horizontal 3:2 editorial photograph for a light ivory and forest-green Zimbabwean security company website. Daylight, credible everyday setting in Zvishavane, realistic skin and materials, restrained natural colour. Put the essential subjects within the central 80% for a gently cropped landscape thumbnail. No title, captions, framing graphics, stock watermark or collage.

Uniform direction for the personnel photographs follows.

The attached white M-in-shield mark is the Mchengeti company emblem. When there is a uniform, show a cream embroidered M-shield and a visible name tape reading exactly MCHENGETI on the charcoal uniform.

**[armed-pair](../public/images/armed-pair.webp)**

Two distinct Black Zimbabwean civilian security officers on a quiet shift in front of a low commercial gatehouse. Both stand calmly, at ease and looking out across the property, shown from head to upper thighs, from a slight three-quarter angle. The officer on the left wears a clearly visible full-size black patrol long gun on a shoulder sling, resting diagonally across his vest, muzzle down. The officer on the right stands with his near hip in profile, visibly carrying a smaller black duty pistol in an open-top belt holster with its distinctive grip and rear slide clearly visible. Leave sufficient space below the belt so the holstered handgun remains prominent. Position both firearms on camera-facing sides; professional and relaxed group portrait rather than an action scene. No one points, aims or fires. Charcoal utility uniforms, no camouflage, no police or national insignia.

**[canine-training](../public/images/canine-training.webp)**

Candid documentary sports photograph of an active, supervised working-dog exercise in a fenced residential backyard in Zimbabwe: grass, warm brick wall, leafy tree, late afternoon daylight. Exactly TWO adult Zimbabwean professionals and ONE working German shepherd, in a wide side-on view. A charcoal-uniformed handler at left holds the dog's lead and watches. At right a different adult trainer wearing a padded protective suit is engaged with the dog. The trainer's bent forearm is fully covered from hand to upper arm by a bulky, visibly woven tan jute bite sleeve. The German shepherd is actively biting and gripping ONLY the middle of this thick sleeve, dog's mouth and teeth in contact with the material, dog athletic and focused. Clearly show the handler, trainer, dog and padded sleeve as one coherent scene at thumbnail scale. Nobody is hurt, calm supervised exercise, no exposed skin in the dog's mouth, no blood. No diagram or instructions. Clear natural anatomy.

**[response-team](../public/images/response-team.webp)**

A Mchengeti response officer at the open driver's door of a white security patrol pickup outside a modest Zimbabwean business compound. Dispatch radio at shoulder. Wide three-quarter view of the officer and the pickup, with the company's M-shield as a restrained green door decal. Strong simple composition that immediately reads as a mobile response team, no emergency in progress. Low afternoon sun.

**[monitored-alarm](../public/images/monitored-alarm.webp)**

Product reportage close-up of a clean wall-mounted intruder alarm control keypad inside a cream plaster entrance hall in a Zimbabwean home. A simple pale housing, small neutral status screen with one green indicator and tactile numbered buttons. A closed entry door and small white door contact softly out of focus behind it. Professional installation, tactile finish, warm sidelight. No person, no entered code, no legible instructions, no brand logos.

**[cctv-camera](../public/images/cctv-camera.webp)**

A single contemporary white outdoor bullet-type CCTV camera mounted under the eave of a modest brick commercial building. Weather hood, optical lens and swivel bracket in sharp focus, softly blurred leafy courtyard and bright sky beyond. Fill most of the frame with the camera housing and lens, instantly legible at small thumbnail size. No people, no signage, no logos, daytime.

**[entry-reader](../public/images/entry-reader.webp)**

Close-up documentary photo of a dark-skinned adult hand presenting a plain ivory contactless access badge beside a slim charcoal card reader with a single green status light. The reader is mounted on the jamb of a wood-and-glass office entrance. Carefully focus on the card and reader together, with the office visible as a soft warm reflection. No keys, card numbers, personal details, instruction graphics or logos.

**[site-assessment](../public/images/site-assessment.webp)**

Candid daylight photo at a Zimbabwean commercial site. A Black Zimbabwean woman in a Mchengeti supervisor uniform and a civilian property manager stand side-by-side in front of a brick perimeter gate. She holds a clipboard with a simple site sketch against her torso and gestures toward the entrance as they discuss site requirements. Three-quarter view with both faces, the clipboard and gate visible in one composition. No legible site-plan details. Natural, observational, different from a posed handshake.

</details>

<details>
<summary>Rapid response vehicle image</summary>

[The Toyota Aqua image](../public/images/rapid-response-aqua.webp) is an ImageGen illustration using the supplied fleet photograph for photographic direction and the M-shield for the door livery.

A single ordinary, candid fleet photograph of a white first-generation NHP10 Toyota Aqua (Toyota Prius c) five-door subcompact hybrid hatchback parked on a gravel driveway under leafy shade in Zvishavane. Show the actual Aqua model's distinctive swept-up triangular headlights, short curved bonnet, tall hatchback roofline, small factory wheels. The first reference photo is for Zimbabwean on-location photography, lens angle, scale and natural daylight only. Its car is a different model. Re-create the scene with the Toyota Aqua. Landscape 3:2; full vehicle including tyres, front three-quarter side view facing right. Mchengeti's dark forest green M-shield, exactly like the second reference, professionally applied to front side door above modest lettering MCHENGETI and RAPID RESPONSE. Clean, simple local fleet livery, modest discreet roof lightbar, no other company names. The entire vehicle has NO license plates: front bumper mounting recess is empty and body-coloured, no blank rectangle, numbers or registration anywhere. No people. Realistic used fleet car in normal condition: a dusting of red soil on tyres, slight paint swirls, accurate glass reflections, broken tree shadows, sun-faded boundary wall, unremarkable background. Natural exposure like a camera photo, no cinematic grade, HDR, concept art, artificial gloss, oversharpening or overlaid graphics.

</details>
