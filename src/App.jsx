import React, { useEffect, useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import "./App.css";

const imagesByName = Object.fromEntries(
  Object.entries(
    import.meta.glob("./assets/images/*.{png,jpg,jpeg,webp}", {
      eager: true,
      import: "default",
    })
  ).map(([path, url]) => [path.split("/").pop(), url])
);

const CATALOG_DATA = [
  {
    titleKhmer: "១. ផ្នែកពិនិត្យរោគ (Screening)",
    titleEnglish: "Screening",
    image: "1.png",
    items: [{ name: "ពិគ្រោះយោបល់ (Consultation)", price: "$10.00" }],
  },
  {
    titleKhmer: "២. ផ្នែករោគអញ្ចាញធ្មេញ (ការសម្អាត)",
    titleEnglish: "Periodontic (Scaling)",
    image: "2.png",
    items: [
      { name: "សំអាតធ្មេញ (Scaling)", price: "$10.00" },
      { name: "សំអាតកំបោរក្នុងអញ្ចាញធ្មេញ (Deep Scaling)", price: "$15.00" },
      {
        name: "សំអាតកំបោរក្នុងអញ្ចាញធ្មេញ (Deep Scaling ជាមួយ PT-E)",
        price: "$30.00",
      },
    ],
  },
  {
    titleKhmer: "៣. ផ្នែកកាត់កែសម្រស់អញ្ចាញធ្មេញ",
    titleEnglish: "Gingival Esthetic",
    image: "3.png",
    items: [
      {
        name: "កាត់អញ្ចាញ [ធ្មេញ១] (Gingival Esthetic Reconstruction)",
        price: "$30.00",
      },
    ],
  },
  {
    titleKhmer: "៤. ផ្នែកធ្វើអោយធ្មេញស (Whitening)",
    titleEnglish: "Tooth Whitening",
    image: "4.png",
    items: [
      { name: "ធ្វើធ្មេញអោយស នៅផ្ទះ (Home Whitening)", price: "$90.00" },
      { name: "ធ្វើធ្មេញអោយស ដោយកាំរស្មី (Office Whitening)", price: "$120.00" },
      {
        name: "ធ្វើធ្មេញអោយស ដោយកាំរស្មី (Office Whitening ២ដង)",
        price: "$199.00",
      },
    ],
  },
  {
    titleKhmer: "៥. ផ្នែកតម្រង់ធ្មេញ (My Obrac)",
    titleEnglish: "My Obrac System",
    image: "5.png",
    items: [{ name: "My Obrac", price: "$300.00" }],
  },
  {
    titleKhmer: "៦. ផ្នែកឧបករណ៍តម្រង់ធ្មេញ (Orthodontics)",
    titleEnglish: "Orthodontics Brackets",
    image: "14.png",
    items: [
      { name: "One buccal", price: "$5.00" },
      { name: "One bracket", price: "$20.00" },
      {
        name: "ពត់ធ្មេញប្រើ Bracket (Fixed Appliance/Bracket Class 1)",
        price: "$1,800.00",
      },
      {
        name: "ពត់ធ្មេញប្រើ Bracket (Fixed Appliance/Bracket Class 2)",
        price: "$2,300.00",
      },
      {
        name: "ពត់ធ្មេញប្រើ Bracket (Fixed Appliance/Bracket Class 3)",
        price: "$2,800.00",
      },
    ],
  },
  {
    titleKhmer: "៧. ផ្នែករក្សាស្ថានភាពធ្មេញ និងឧបករណ៍ដោះដាក់",
    titleEnglish: "Retainers & Removable Appliances",
    image: "15.png",
    items: [
      { name: "Re Bond", price: "$10.00" },
      { name: "Mini orthodontic Screw", price: "$100.00" },
      { name: "Retainer (one appliance) Upper & Lower", price: "$120.00" },
      { name: "Retainer Clear (one appliance) Upper & Lower", price: "$120.00" },
    ],
  },
  {
    titleKhmer: "៨. ផ្នែកវីនៀរ (Dental Veneers)",
    titleEnglish: "Prosthodontics - Veneers",
    image: "veneer-1.png",
    items: [
      { name: "ធ្មេញ Ceramic Veneer", price: "$200.00" },
      { name: "ធ្មេញ Emex Veneer", price: "$300.00" },
    ],
  },
  {
    titleKhmer: "៩. ផ្នែកប៉ះធ្មេញ និងការពារ (Restorative Dentistry)",
    titleEnglish: "Restorative Dentistry",
    image: "6.png",
    items: [
      { name: "បិទការពារធ្មេញ", price: "$6.00" },
      { name: "ប៉ះធ្មេញក្មេង Filling (Primary)", price: "$6.00" },
      { name: "ប៉ះធ្មេញ (ផ្នែក I, V) Filling (Class I, V)", price: "$10.00" },
      {
        name: "ប៉ះធ្មេញ (ផ្នែក II, III, IV) Filling (Class II, III, IV)",
        price: "$15.00",
      },
      {
        name: "ប៉ះធ្មេញដែលមានប្រហោងធំ (GIC ក្រឡុក) Filling GIC",
        price: "$20.00",
      },
    ],
  },
  {
    titleKhmer: "១០. ផ្នែកព្យាបាលឫសធ្មេញ (Endodontics)",
    titleEnglish: "Endodontics",
    image: "7.png",
    items: [
      { name: "ព្យាបាលធ្មេញក្មេង Root canal (Primary tooth)", price: "$25.00" },
      { name: "ព្យាបាលធ្មេញមុខ Root canal (Anterior tooth)", price: "$25.00" },
      { name: "ព្យាបាលធ្មេញថ្គាម Root canal (Posterior tooth)", price: "$35.00" },
      {
        name: "ព្យាបាលធ្មេញបាញ់ (Vitapex) Root canal vitapex",
        price: "$50.00",
      },
      {
        name: "ព្យាបាលធ្មេញថ្គាមទាល់ Root canal (Wisdom tooth)",
        price: "$80.00",
      },
    ],
  },
  {
    titleKhmer: "១១. ផ្នែកដកធ្មេញ (Extractions)",
    titleEnglish: "Oral Surgery - Extractions",
    image: "8.png",
    items: [
      { name: "ដកធ្មេញក្មេង Extraction (Primary tooth)", price: "$6.00" },
      { name: "ដកធ្មេញមុខ Extraction (Anterior tooth)", price: "$25.00" },
      { name: "ដកធ្មេញថ្គាម Extraction (Posterior tooth)", price: "$35.00" },
      { name: "ដកធ្មេញថ្គាមទាល់ Extraction (Wisdom tooth)", price: "$50.00" },
    ],
  },
  {
    titleKhmer: "១២. ផ្នែកវះ (Surgery)",
    titleEnglish: "Oral Surgery - Impacted Tooth",
    image: "10.1.jpg",
    items: [
      {
        name: "វះកាត់ថ្គាមទាល់កប់ពាក់កណ្តាល Surgical removal impacted tooth",
        price: "$100.00",
      },
      {
        name: "វះកាត់ថ្គាមទាល់ Surgical removal impacted tooth",
        price: "$200.00",
      },
    ],
  },
  {
    titleKhmer: "១៣. ផ្នែកវះកាត់មាត់ធ្មេញ (Oral Surgery)",
    titleEnglish: "Oral Surgery",
    image: "9.jpg",
    items: [{ name: "វះកាត់ចុងឫស Apicectomy", price: "$80.00" }],
  },
  {
    titleKhmer: "១៤. ផ្នែកស្រោបធ្មេញ និងគ្រង (Crowns)",
    titleEnglish: "Prosthodontics - Crowns",
    image: "10.png",
    items: [
      { name: "ធ្មេញអ៊ីណុក Inox", price: "$80.00" },
      { name: "ធ្មេញសេរ៉ាមិច Ceramic Crown", price: "$110.00" },
      { name: "ធ្មេញហ្វ្រីនីកែល Ceramic Free Nickel", price: "$150.00" },
      { name: "ធ្មេញទីតានីញ៉ូម Titanium Crown", price: "$180.00" },
      { name: "ធ្មេញហ្ស៊ីកូញ៉ូម Zirconium crown", price: "$310.00" },
      { name: "ធ្មេញហ្ស៊ីកូញ៉ូមពេញ Full Zirconium", price: "$400.00" },
    ],
  },
  {
    titleKhmer: "១៥. ផ្នែកបង្គោលធ្មេញ និងជួសជុលគ្រងធ្មេញ",
    titleEnglish: "Post Core & Crown Fixes",
    image: "11.png",
    items: [
      {
        name: "កាត់ធ្មេញ (១គ្រាប់) Removing old crown (one crown)",
        price: "$3.00",
      },
      { name: "ធ្មេញបណ្តោះអាសន្ន (១គ្រាប់) Temporary Crown", price: "$5.00" },
      {
        name: "ភ្ជាប់ធ្មេញ (១គ្រាប់) Crown fixing (one crown)",
        price: "$10.00",
      },
      { name: "បង្គោលធ្មេញលោហៈ Post Core Metal", price: "$10.00" },
      { name: "បង្គោលធ្មេញហ្វ្រីនីកែល Post Core Nickel Free", price: "$25.00" },
      { name: "បង្គោលធ្មេញហ្ស៊ីកូញ៉ូម Post Core Zirconium", price: "$80.00" },
    ],
  },
  {
    titleKhmer: "១៦. ផ្នែកឆ្អឹងលោហៈធាតុ និងធ្មេញជ័រ",
    titleEnglish: "Skeletal Frames & Teeth",
    image: "12.png",
    items: [
      { name: "ដាំធ្មេញសេរ៉ាមិច Ceramic tooth (One tooth)", price: "$80.00" },
      {
        name: "គ្រោងអញ្ចាញរឹង (១ក្រាស់) Hard/Soft gum frame (One arch)",
        price: "$80.00",
      },
      {
        name: "គ្រោងអញ្ចាញទន់ (១ក្រាស់) Hard/Soft gum frame (One arch)",
        price: "$120.00",
      },
      {
        name: "គ្រោងលោហៈធាតុ (១ក្រាស់) Stainless Steel frame (One arch)",
        price: "$120.00",
      },
      { name: "ធ្មេញ Complete Denture", price: "$300.00" },
      { name: "ធ្មេញដោះដាក់គ្រោងលោហៈធាតុ Skellete", price: "$200.00" },
    ],
  },
  {
    titleKhmer: "១៧. ផ្នែកធ្មេញជ័រដោះដាក់ និងគន្លឹះ",
    titleEnglish: "Dentures & Attachments",
    image: "13.png",
    items: [
      {
        name: "ធ្មេញរ៉េស៊ីនស្ដីឡាតេ (១គ្រាប់) Resin (Skellete one tooth)",
        price: "$15.00",
      },
      {
        name: "ធ្មេញរ៉េស៊ីនស្ដីឡាតេ (១គ្រាប់) Composit (Skellete one tooth)",
        price: "$25.00",
      },
      { name: "កែក្រអូមចាស់អោយប្រើបាន", price: "$50.00" },
      { name: "គន្លឹះធ្មេញដោះដាក់ Attachment Key (one key)", price: "$120.00" },
    ],
  },
  {
    titleKhmer: "១៨. ផ្នែកដាំបង្គោលធ្មេញក្នុងឆ្អឹង (Implants)",
    titleEnglish: "Dental Implants",
    image: "16.png",
    items: [
      { name: "ឆ្អឹងថែម (Bone graft Small)", price: "$250.00" },
      { name: "ឆ្អឹងថែម (Bone graft Big)", price: "$450.00" },
      { name: "ដាំបង្គោលក្នុងឆ្អឹង Implant Megagen", price: "$700.00" },
      { name: "ដាំបង្គោលក្នុងឆ្អឹង Implant Osstem", price: "$1,000.00" },
      { name: "ដាំបង្គោលក្នុងឆ្អឹង Implant B&B", price: "$1,300.00" },
    ],
  },
  {
    titleKhmer: "១៩. ផ្នែកស្រោបធ្មេញលើបង្គោលដាំ (Implants Crowns)",
    titleEnglish: "Crowns on Implants",
    image: "17.png",
    items: [
      {
        name: "ធ្មេញទីតានីញ៉ូមលើ Implant (Titanium Crown on implant)",
        price: "$300.00",
      },
      {
        name: "ធ្មេញហ្ស៊ីកូញ៉ូមលើ Implant (Zirconium crown on implant)",
        price: "$700.00",
      },
      {
        name: "ធ្មេញហ្ស៊ីកូញ៉ូមពេញលើ Implant (Full Zirconium crown on implant)",
        price: "$700.00",
      },
      {
        name: "បណ្តោះអាសន្នលើ Implant 1 គ្រាប់ (Temporary one tooth)",
        price: "$50.00",
      },
      {
        name: "បណ្តោះអាសន្នលើ Implant 1 ក្រាស់ (Temporary one Arch)",
        price: "$500.00",
      },
    ],
  },
  {
    titleKhmer: "២០. ផ្នែកថតកាំរស្មីអ៊ិច (X-Ray)",
    titleEnglish: "X-Ray & Imaging",
    image: "18.png",
    items: [
      { name: "ថត CBCT (3D)", price: "$40.00" },
      { name: "ថតហ្វ៊ីលំធំ Panoramic (OPG)", price: "$20.00" },
      { name: "ថតផ្នែកចំហៀង Cephalometric (Lateral)", price: "$20.00" },
      { name: "ថតហ្វ៊ីលំតូច Periapical (PA)", price: "$3.00" },
    ],
  },
];

const Page = React.forwardRef(
  ({ children, className = "", density = "soft" }, ref) => (
    <div ref={ref} className={`page ${className}`} data-density={density}>
      {children}
    </div>
  )
);
Page.displayName = "Page";

export default function App() {
  const bookRef = useRef(null);
  const containerRef = useRef(null);

  const [layout, setLayout] = useState({
    width: 520,
    height: 680,
    usePortrait: false,
    key: "landscape-520-680",
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let timer = null;

    const computeLayout = () => {
      const rect = el.getBoundingClientRect();
      const padX = rect.width < 820 ? 20 : 36;
      const padY = rect.height < 700 ? 12 : 18;
      const availW = Math.max(260, rect.width - padX);
      const availH = Math.max(340, rect.height - padY);

      // Single-page portrait for narrow screens or iPad Portrait
      const usePortrait = availW < 820 || availH > availW * 1.05;

      // Wider pages while still reserving room for the book frame & shadow
      const pageW = usePortrait
        ? Math.floor(Math.min(availW * 0.96, availH * 0.78))
        : Math.floor(Math.min((availW * 0.98) / 2, availH * 0.92));

      // Taller than before, but wide enough to fill the spread nicely
      const ratio = usePortrait ? 1.38 : 1.24;
      const pageH = Math.floor(Math.min(availH * 0.98, pageW * ratio));

      const next = {
        width: Math.max(240, pageW),
        height: Math.max(360, pageH),
        usePortrait,
        key: `${usePortrait ? "p" : "l"}-${Math.round(pageW / 16)}-${Math.round(pageH / 16)}`,
      };

      setLayout((prev) => (prev.key === next.key ? prev : next));
    };

    computeLayout();

    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(computeLayout, 120);
    });

    observer.observe(el);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  const logoUrl = imagesByName["logo.png"] || "";

  return (
    <div className="book-wrapper">
      <div className="book-container" ref={containerRef}>
        <HTMLFlipBook
          key={layout.key}
          ref={bookRef}
          width={layout.width}
          height={layout.height}
          size="fixed"
          minWidth={260}
          maxWidth={900}
          minHeight={340}
          maxHeight={1200}
          usePortrait={layout.usePortrait}
          showCover={true}
          drawShadow={true}
          maxShadowOpacity={0.35}
          flippingTime={600}
          mobileScrollSupport={true}
          className="flip-book"
        >
          {/* Front Cover */}
          <Page className="page-cover" density="hard">
            <div className="page-content header-cover-style">
              {logoUrl && (
                <img src={logoUrl} alt="52 Dental Clinic Logo" className="logo" />
              )}
              <h2>ពេទ្យធ្មេញ ៥២ ធ្មេញ</h2>
              <h1>52 Dental Clinic</h1>
              <div className="catalog-title">តារាងតម្លៃ (Price List)</div>
            </div>
          </Page>

          {/* 20 Price List Pages */}
          {CATALOG_DATA.map((section, idx) => {
            const imgUrl = imagesByName[section.image] || "";
            return (
              <Page key={section.titleKhmer}>
                <div className="page-content">
                  <div className="section-header">
                    <h3>{section.titleKhmer}</h3>
                  </div>
                  <div className="price-list">
                    {section.items.map((item) => (
                      <div className="price-item" key={item.name}>
                        <span className="item-name">{item.name}</span>
                        <span className="item-price">{item.price}</span>
                      </div>
                    ))}
                  </div>
                  <div className="section-image">
                    {imgUrl && (
                      <img src={imgUrl} alt={`${section.titleEnglish} Visual`} />
                    )}
                  </div>
                  <div className="page-footer-number">{idx + 1}</div>
                </div>
              </Page>
            );
          })}

          {/* Back Cover */}
          <Page className="page-cover" density="hard">
            <div className="page-content header-cover-style">
              <h1>សូមអរគុណ</h1>
            </div>
          </Page>
        </HTMLFlipBook>
      </div>
    </div>
  );
}
