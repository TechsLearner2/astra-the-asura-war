# Boss art research and redesign notes

Working brief for the game’s boss artwork. Descriptions vary by recension and tradition. The visual details below are tied to the cited passages; clothing, poses, color, and equipment not mentioned there remain artistic choices, not scriptural claims. The on-screen sprites must remain legible at game scale and keep existing combat mechanics intact.

**Ravana: retain the current artwork unchanged at the user's request.**

## Text-grounded directions

- **Tataka** — The Valmiki Ramayana describes a powerful, shape-changing yakshi, with the strength of a thousand elephants. A large, intimidating figure is supported; a particular skin color, costume, or animal anatomy is not established by this passage. Source: [Bala Kanda 1.24](https://www.valmiki.iitk.ac.in/sloka?field_kanda_tid=1&field_sarga_value=24&language=ro).
- **Khara** — Depicted fighting from a chariot with a strong bow and arrows. Design as a formidable archer; the game can omit the chariot for readability, but a boar face or horns should not be passed off as textual. Source: [Aranya Kanda 3.28](https://valmiki.iitk.ac.in/sloka?field_kanda_tid=3&field_sarga_value=28&language=ro).
- **Mahishasura** — The Devi Mahatmya describes a buffalo with horns, hooves and tail; he also assumes lion, sword-bearing human, and elephant forms. Choose a complete buffalo body, not a buffalo-headed humanoid, if using the buffalo phase. Source: [Devi Mahatmya 3.21–33](https://devimahatmya.com/book/chapter-3-the-slaying-of-mahisasura/).
- **Maricha** — His magical deer form has golden coloring, silver spots, gem-like antlers and a pale belly. Use a believable deer silhouette rather than a humanoid monster. Source: [Aranya Kanda 3.42](https://www.valmiki.iitk.ac.in/summary?field_kanda_tid=3&field_sarga_value=42). His other form is separately described as dark-cloud-like, with golden earrings and a weapon: [3.38](https://valmiki.iitk.ac.in/sloka?field_kanda_tid=3&field_sarga_value=38&language=dv).
- **Kumbhakarna** — Enormous warrior described with a crown, earrings, gold armor, garlands, a dark-blue girdle and spear. Do not assume tusks or a cartoon ogre face from that description. Source: [Yuddha Kanda, chapter 65](https://www.wisdomlib.org/hinduism/book/the-ramayana-of-valmiki/d/doc424694.html).
- **Narakasura** — In Bhagavata Purana 10.59 he fights from an elephant and takes up a trident; the account also refers to a diadem and earrings. The game’s standing form and clothing are adaptations, not an exact textual portrait. Source: [account of Bhagavata 10.59](https://vedapath.app/blog/narakasura-why-south-india-and-goa-celebrate-diwali-a-day-early); see also the [Metropolitan Museum's manuscript illustration](https://www.metmuseum.org/art/collection/search/37849), an example of a later artistic tradition rather than a literal reconstruction.
- **Indrajit** — A warrior with a bow and arrows fighting from a chariot. Design the weapon and princely military character around that detail; armor, color and ornaments need careful qualification. Source: [Sundara Kanda 5.48](https://valmiki.iitk.ac.in/sloka?field_kanda_tid=5&field_sarga_value=48&language=ro).
- **Simhika** — A shape-changing sea creature who seizes shadows, grows, and opens a vast mouth. Specific clothing, extra arms, horns, or purple colors are not established by this account. Source: [Sundara Kanda 5.1](https://www.valmikiramayan.net/sundara/sarga1/sundara_1_prose.htm).
- **Atikaya** — Mountain-sized warrior with crown, earrings, bow and extraordinary armor; he fights from a chariot. A standing armored archer is a game-scale adaptation. Source: [Yuddha Kanda 6.71](https://www.valmikiramayan.net/yuddha/sarga71/yuddha_71_prose.htm).
- **Surpanakha** — Aranya Kanda 3.17 contrasts her appearance with Rama's, including copper-colored hair. Shape and beauty can vary in tellings, and the text's judgments need not be translated into caricature; make her a serious, individually characterized figure. Source: [3.17.10–12](https://valmiki.iitk.ac.in/content?field_kanda_tid=3&field_sarga_value=17&field_sloka_value=11&language=ro).
- **Ahiravana** — His story belongs to later regional Ramayana traditions rather than the Valmiki Ramayana; traditions differ. Patala and his role as an illusion-wielding king inform the design, but do not claim a single authoritative ancient portrait. Source: [study of Mahiravana traditions in Assam](https://www.questjournals.org/jrhss/papers/vol10-issue11/10113942.pdf).

## Implementation constraints

- Keep Ravana's renderer, appearance and assets untouched.
- Research does not imply every named enemy is an asura in the same sense; preserve distinct identities and traditions.
- Validate any generated image for silhouette, weapon, unwanted anatomy, framing, legibility, and background removal before incorporating it. Do not silently introduce unverified details as textual facts.
- Preserve the existing procedural renderer as a fallback if new art has not loaded. Test boss portraits in the guide as well as in combat and check mobile performance.
