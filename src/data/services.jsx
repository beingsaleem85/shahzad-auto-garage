import React from 'react';

export const garageInfo = {
  name: "Shahzad Auto Garage",
  tagline: "Precision Automotive Care. Built on Trust.",
  phone: "+92 342 4793753",
  phoneRaw: "+923424793753",
  phoneLink: "tel:+923424793753",
  whatsapp: "+92 342 4793753",
  whatsappRaw: "923424793753",
  whatsappLink: "https://wa.me/923424793753",
  address: "Opposite Lucky Star Cricket Stadium, G-11/1 Golra Service Road, Islamabad",
  locationLink: "https://share.google/w6jiCzr4mbjRdOAXS",
  hours: {
    weekdays: "Open 24/7 (24 Hours, 7 Days a Week)",
    emergency: "24/7 available in case of emergency"
  },
  logo: "/logo/shahzad-auto-garage-logo.webp"
};

export const servicesData = [
  {
    id: "engine-overhauling-islamabad",
    slug: "engine-overhauling-islamabad",
    title: "Engine Overhauling",
    metaTitle: "Engine Overhauling in Islamabad | Shahzad Auto Garage",
    metaDescription: "Engine overhauling in G-11/1 Islamabad at Shahzad Auto Garage. Compression restoration, piston ring replacement & engine rebuilds. Call +923424793753.",
    h1: "Engine Overhauling Service in G-11/1, Islamabad",
    shortDescription: "Complete engine dismantling, cylinder block inspection, precision component replacement, and factory torque calibration in Islamabad.",
    iconName: "Cpu",
    image: "/services/engine-overhauling.webp",
    heroImage: "/services/engine-overhauling.webp",
    heroSubtitle: "Restoring Engine Compression, Horsepower & Thermal Stability in Islamabad.",
    overview: `When an engine suffers severe wear, loss of compression, blue exhaust smoke, or excessive oil consumption, a complete engine overhaul provides a reliable, cost-effective path to renewed automotive performance. At Shahzad Auto Garage in G-11/1 Golra Service Road, Islamabad, our engine overhauling service follows an engineering-grade procedure designed to restore factory power specifications.

Our master mechanics perform complete engine removal, deep cleaning, cylinder bore measuring, valve grinding, piston ring setting, crankshaft journal inspection, and precision torque reassembly. Whether your Japanese, European, or local vehicle requires a full top-to-bottom engine rebuild or cylinder head overhaul, we ensure strict adherence to original manufacturer tolerances and pressure testing standards.`,
    whatWeCoverTitle: "Engineering Steps in Our Islamabad Engine Overhaul",
    whatWeCover: [
      { title: "Engine Diagnostics & Inspection", desc: "Compression testing, physical cylinder analysis, and thorough inspection to determine exact wear." },
      { title: "Systematic Removal & Disassembly", desc: "Safe extraction of the engine block, cylinder head, pistons, connecting rods, and crankshaft assembly." },
      { title: "Micro-Measurement & Chemical Cleaning", desc: "Chemical de-greasing and micrometer measurement of cylinder walls, valve seats, and bearing journals." },
      { title: "Precision OEM Component Fitting", desc: "Installing new pistons, piston rings, main bearings, rod bearings, valve guides, timing kits, and oil pumps." },
      { title: "Factory Torque Reassembly", desc: "Rebuilding the engine adhering strictly to manufacturer torque sequences, head bolt angles, and gasket clearances." },
      { title: "Thermal Testing & Break-in Audit", desc: "Initial break-in procedure, oil pressure monitoring, thermal leak checking, and road testing across Islamabad." }
    ],
    benefits: [
      "Eliminates excessive oil burning, blue exhaust smoke, and engine knocking noises",
      "Restores original engine horsepower, torque response, and fuel efficiency",
      "Cost-effective alternative to purchasing an expensive brand-new engine assembly",
      "Backed by post-assembly compression testing and workshop satisfaction guarantee"
    ],
    faqs: [
      {
        question: "How long does a complete engine overhaul take at Shahzad Auto Garage Islamabad?",
        answer: "The time and cost of an engine overhaul depend on the engine's condition, so we confirm both only after inspecting your vehicle. The work covers precision machining, micro-inspection, component replacement, torque reassembly, and thermal break-in testing."
      },
      {
        question: "What are the signs that my car needs an engine overhaul?",
        answer: "Common warning signs include continuous blue exhaust smoke, significant oil consumption between services, knocking or banging sounds from the engine bay, severe loss of acceleration, and low cylinder compression."
      },
      {
        question: "Do you offer warranty on engine rebuilding in Islamabad?",
        answer: "Yes, all engine overhaul work at Shahzad Auto Garage includes our workshop standard guarantee covering assembly integrity, oil pressure stability, and workmanship."
      }
    ],
    gallery: [
      "/services/engine-overhauling.webp",
      "/services/oil-change.webp",
      "/services/mechanical-services.webp"
    ]
  },
  {
    id: "brake-service-islamabad",
    slug: "brake-service-islamabad",
    title: "Brake Service",
    metaTitle: "Brake Service & Repair in Islamabad | Shahzad Auto Garage",
    metaDescription: "Professional brake service in G-11/1 Islamabad. Ceramic brake pad replacement, rotor inspection & replacement, ABS diagnostic & fluid flush. Call today.",
    h1: "Brake Repair & Service in G-11/1, Islamabad",
    shortDescription: "Precision brake inspections, ceramic pad replacement, disc rotor inspection and replacement, and synthetic brake fluid flushing for maximum stopping safety.",
    iconName: "ShieldAlert",
    image: "/services/brake-service.webp",
    heroImage: "/services/brake-service.webp",
    heroSubtitle: "Uncompromising Stopping Safety, Firm Pedal Feedback & Maximum Braking Efficiency.",
    overview: `Braking integrity is the most critical safety feature of any motor vehicle. At Shahzad Auto Garage on Golra Service Road, G-11/1 Islamabad, our specialized brake service covers comprehensive physical and electronic audits of brake rotors, ceramic pads, hydraulic calipers, lines, master cylinders, and ABS modules.

Whether your car is experiencing high-pitched brake squeaking, steering wheel shudder during high-speed braking, or a soft, spongy brake pedal, our experienced technicians pinpoint and resolve the underlying issue. We utilize premium ceramic brake pads and quality brake components to ensure smooth, noise-free, immediate stopping power under all Islamabad driving conditions.`,
    whatWeCoverTitle: "Comprehensive Brake Service & Repair Scope",
    whatWeCover: [
      { title: "Brake System Health & Safety Audit", desc: "Measuring pad thickness, rotor runout, caliper piston retraction, and hydraulic line pressure integrity." },
      { title: "Ceramic & Semi-Metallic Pad Replacement", desc: "Fitting low-dust, high-friction ceramic or heavy-duty brake pads for silent, confident stopping performance." },
      { title: "Rotor Inspection & Replacement", desc: "Disc rotor inspection to address warping shudders, or installation of vented OEM replacement discs." },
      { title: "Synthetic Hydraulic Fluid Bleed & Flush", desc: "Flushing old, moisture-contaminated brake fluid with high-boiling-point synthetic fluid to restore firm pedal feel." },
      { title: "Caliper & Slider Pin Overhaul", desc: "Cleaning, lubricating slider pins, and replacing worn rubber dust boots to prevent brake drag and overheating." },
      { title: "ABS Module & Sensor Scanning", desc: "Diagnosing ABS warning lights, traction control flags, and electronic parking brake actuator faults." }
    ],
    benefits: [
      "Eliminates squealing, grinding, and brake shudder during high-speed braking",
      "Significantly reduces vehicle stopping distance under emergency braking conditions",
      "Restores firm, immediate brake pedal response and tactile feedback",
      "Extends rotor and caliper lifespans by eliminating uneven friction drag"
    ],
    faqs: [
      {
        question: "Why are my car brakes squeaking when I slow down?",
        answer: "Brake squeaking is typically caused by worn brake pad wear indicators contacting the rotor, glazed pad surfaces, or low-quality brake pad friction material. Our technicians inspect pads and rotors to restore quiet braking."
      },
      {
        question: "How often should brake fluid be flushed in Islamabad?",
        answer: "We recommend flushing brake fluid every 2 years or 40,000 km, as brake fluid absorbs atmospheric moisture over time, lowering its boiling point and degrading pedal firmness."
      }
    ],
    gallery: [
      "/services/brake-service.webp",
      "/services/suspension-transmission.webp",
      "/services/mechanical-services.webp"
    ]
  },
  {
    id: "electrical-diagnostics-islamabad",
    slug: "electrical-diagnostics-islamabad",
    title: "Electrical Diagnostics",
    metaTitle: "Electrical Diagnostics Islamabad | Shahzad Auto Garage",
    metaDescription: "Computerized OBD-II electrical diagnostics in G-11/1 Islamabad. ECU scanning, check engine light, alternator & wiring repairs at Shahzad Auto Garage.",
    h1: "Car Electrical Diagnostics & ECU Scanning in Islamabad",
    shortDescription: "Computerized OBD-II diagnostic scanning, live ECU data analysis, sensor testing, battery/alternator checks, and wiring short circuit repairs.",
    iconName: "Zap",
    image: "/services/electrical-diagnostics.webp",
    heroImage: "/services/electrical-diagnostics.webp",
    heroSubtitle: "Computerized OBD-II Scans & Advanced Automotive Electronic Fault Resolution.",
    overview: `Modern vehicles are sophisticated electronic networks incorporating dozens of onboard computers (ECU, TCU, ABS, BCM), digital sensors, and high-voltage wiring looms. When warning lights illuminate on your dashboard or unexpected electrical failures occur, guesswork can lead to unnecessary, costly part replacements.

At Shahzad Auto Garage in G-11/1 Islamabad, we utilize high-grade OBD-II diagnostic scanners, computerized diagnostic tools, and calibrated multimeters to pinpoint electronic sensor failures, charging circuit faults, starter issues, and wiring shorts quickly and accurately. We provide clear code diagnostics and transparent electronic repair solutions for all Japanese, European, and local vehicles.`,
    whatWeCoverTitle: "Complete Auto Electrical & Electronic Services",
    whatWeCover: [
      { title: "Computerized OBD-II ECU Scanning", desc: "Interrogating onboard computer modules to read live data streams, freeze-frame data, and diagnostic trouble codes (DTCs)." },
      { title: "Check Engine Light Troubleshooting", desc: "Pinpointing exact sensor failures behind amber or red dashboard warning icons before clearing codes." },
      { title: "Battery, Alternator & Starter Testing", desc: "Measuring battery cold cranking amps (CCA), alternator charging voltage, and parasitic current drain." },
      { title: "Electronic Sensor Testing & Calibration", desc: "Testing and calibrating oxygen (O2) sensors, MAF sensors, crankshaft/camshaft position sensors, and throttle bodies." },
      { title: "Wiring Loom & Short Circuit Repairs", desc: "Tracing short circuits, open grounds, corroded wiring connectors, and blown fuse relays." },
      { title: "Auxiliary Electrical & Lighting Overhaul", desc: "Repairing headlight wiring, power window motors, central locking actuators, and instrument cluster gauges." }
    ],
    benefits: [
      "Eliminates trial-and-error part swapping through precise electronic diagnostic fault detection",
      "Resolves persistent Check Engine lights, ABS warnings, and electronic stability control flags",
      "Ensures stable battery charging and reliable engine ignition starting in all weather conditions",
      "Protects expensive onboard vehicle computer modules from harmful electrical voltage spikes"
    ],
    faqs: [
      {
        question: "Can I drive my car if the Check Engine light comes on?",
        answer: "If the Check Engine light is solid, you can drive carefully to our workshop in G-11/1 Islamabad. However, if the light is flashing, pull over safely and call us immediately, as a flashing light indicates a severe misfire that can damage the catalytic converter."
      },
      {
        question: "How long does a computerized OBD-II scan take?",
        answer: "The time depends on the vehicle and the fault, so we tell you after inspection. During the scan we check all electronic modules, review live parameter data, and provide a detailed diagnostic report."
      }
    ],
    gallery: [
      "/services/electrical-diagnostics.webp",
      "/services/mechanical-services.webp",
      "/services/engine-overhauling.webp"
    ]
  },
  {
    id: "suspension-repair-islamabad",
    slug: "suspension-repair-islamabad",
    title: "Suspension Repair",
    metaTitle: "Suspension Repair in Islamabad | Shahzad Auto Garage",
    metaDescription: "Suspension repair & shock absorber replacement in G-11/1 Islamabad. Struts, control arms, ball joints & bushing overhauls at Shahzad Auto Garage.",
    h1: "Car Suspension Repair & Shock Absorber Service in Islamabad",
    shortDescription: "Complete suspension overhaul, shock absorber replacement, control arm bushing renewal, and steering linkage inspection in G-11/1 Islamabad.",
    iconName: "Sliders",
    image: "/services/suspension-transmission.webp",
    heroImage: "/services/suspension-transmission.webp",
    heroSubtitle: "Smooth Ride Quality, Cornering Stability & Noise-Free Suspension Performance.",
    overview: `Your vehicle's suspension system maintains tire contact with the road while absorbing bumps, potholes, and road vibrations. Over time, Islamabad road conditions wear out shock absorbers, gas struts, rubber control arm bushings, ball joints, and tie rod links. Worn suspension components compromise steering control, increase braking distance, and cause rapid uneven tire wear.

At Shahzad Auto Garage in G-11/1 Golra Service Road, Islamabad, our suspension repair specialists inspect and rebuild front and rear suspension systems. We replace leaking shock absorbers, press in heavy-duty polyurethane or OEM rubber bushings, replace loose ball joints, and restore original factory ride smoothness and cornering confidence.`,
    whatWeCoverTitle: "Suspension Component Inspection & Repair Scope",
    whatWeCover: [
      { title: "Shock Absorber & Gas Strut Replacement", desc: "Replacing worn, leaking shocks and struts to eliminate vehicle bouncing, body roll, and bottoming out." },
      { title: "Control Arm & Bushing Pressing", desc: "Replacing worn lower and upper control arm rubber bushings to eliminate clunking sounds over bumps." },
      { title: "Ball Joint & Tie Rod End Renewal", desc: "Inspecting and replacing loose ball joints, inner tie rods, and outer steering rack ends for precise steering." },
      { title: "Sway Bar & Link Bushing Service", desc: "Installing heavy-duty stabilizer link bars and sway bar D-bushings for flat, stable cornering." },
      { title: "Steering Rack & Power Steering Check", desc: "Diagnosing steering wheel play, power steering fluid leaks, rack boots, and steering column joints." },
      { title: "Underbody Fastener Torque Audit", desc: "Retorquing subframe bolts, suspension mounts, and strut tower nuts to original engineering specifications." }
    ],
    benefits: [
      "Restores smooth, quiet, vibration-free ride quality across rough Islamabad roads",
      "Prevents expensive uneven tire tread wear caused by worn control arms and ball joints",
      "Eliminates harsh clunking, squeaking, and knocking noises over speed bumps",
      "Enhances vehicle handling, high-speed stability, and steering responsiveness"
    ],
    faqs: [
      {
        question: "How do I know if my car shock absorbers are worn out?",
        answer: "Signs of worn shock absorbers include excessive bouncing after hitting a bump, oil leaking down the side of the shock absorber body, vehicle dipping forward under braking, and unusual tyre cupping wear."
      },
      {
        question: "Do you install OEM suspension parts in Islamabad?",
        answer: "Yes, we install genuine OEM suspension parts or high-grade aftermarket shock absorbers and bushings according to customer preference and vehicle requirements."
      }
    ],
    gallery: [
      "/services/suspension-transmission.webp",
      "/services/mechanical-services.webp",
      "/services/engine-overhauling.webp"
    ]
  },
  {
    id: "transmission-repair-islamabad",
    slug: "transmission-repair-islamabad",
    title: "Transmission Repair",
    metaTitle: "Transmission Repair Islamabad | Shahzad Auto Garage",
    metaDescription: "Automatic & manual transmission repair in G-11/1 Islamabad. Transmission fluid flush, gear shift troubleshooting & clutch overhaul at Shahzad Garage.",
    h1: "Automatic & Manual Transmission Repair in Islamabad",
    shortDescription: "Automatic CVT/AT transmission fluid flushing, gear shift troubleshooting, clutch plate replacement, and driveline maintenance in G-11/1 Islamabad.",
    iconName: "Sliders",
    image: "/services/suspension-transmission.webp",
    heroImage: "/services/suspension-transmission.webp",
    heroSubtitle: "Seamless Gear Changes, Transmission Fluid Care & Smooth Power Delivery.",
    overview: `The transmission is a complex mechanical and hydraulic component that transfers engine power to your drive wheels. Whether your car has an automatic (CVT, Dual-Clutch, Conventional Torque Converter) or manual gearbox, proper transmission maintenance and fluid service are essential to prevent costly driveline failures.

At Shahzad Auto Garage on Golra Service Road, G-11/1 Islamabad, we specialize in diagnostic troubleshooting, transmission fluid and filter replacements, gear shift solenoid repairs, clutch disc overhauls, CV joint replacements, and differential servicing. We diagnose gear slipping, delayed engagement, harsh shifting, and abnormal gearbox whining with precision.`,
    whatWeCoverTitle: "Transmission & Driveline Service Scope",
    whatWeCover: [
      { title: "Automatic Transmission Fluid (ATF/CVT) Flush", desc: "Draining degraded fluid, replacing sump pan filters, and refilling with exact OEM-specified CVT or ATF fluid." },
      { title: "Manual Transmission & Clutch Overhaul", desc: "Replacing worn clutch discs, pressure plates, release bearings, and servicing flywheels for crisp gear engagement." },
      { title: "Gear Shift Diagnostic & Solenoid Testing", desc: "Scanning transmission control modules (TCU) and testing electronic shift solenoids for smooth gear transitions." },
      { title: "CV Axle Joint & Boot Replacement", desc: "Replacing torn constant velocity (CV) boots and worn drive axle joints to eliminate clicking sounds on full turns." },
      { title: "Differential & Transfer Case Maintenance", desc: "Replacing gear oil in front/rear differentials and transfer cases to prevent gear whining and tooth wear." },
      { title: "Transmission Fluid Leak Repairs", desc: "Replacing worn torque converter seals, output shaft seals, pan gaskets, and cooler lines." }
    ],
    benefits: [
      "Eliminates gear slipping, delayed acceleration, and harsh gear shift thumps",
      "Extends automatic transmission gearbox life by removing internal thermal sludge",
      "Restores smooth, light manual clutch pedal action and precise gear selection",
      "Prevents total transmission failure through timely fluid and filter maintenance"
    ],
    faqs: [
      {
        question: "How often should CVT / Automatic transmission fluid be changed?",
        answer: "Automatic and CVT transmission fluid should generally be replaced every 40,000 to 50,000 km, or according to manufacturer recommendations. Clean fluid prevents CVT belt slippage and solenoid clogging."
      },
      {
        question: "Why is my car making a clicking noise when turning?",
        answer: "A sharp clicking or popping noise when turning tightly usually indicates a worn outer CV axle joint or torn rubber grease boot. We replace CV joints to protect drive axle safety."
      }
    ],
    gallery: [
      "/services/suspension-transmission.webp",
      "/services/mechanical-services.webp",
      "/services/engine-overhauling.webp"
    ]
  },
  {
    id: "oil-change-islamabad",
    slug: "oil-change-islamabad",
    title: "Oil Change",
    metaTitle: "Oil Change Service in Islamabad | Shahzad Auto Garage",
    metaDescription: "Synthetic engine oil change in G-11/1 Islamabad. Genuine oil filters, multi-point fluid top-ups & safety inspection at Shahzad Auto Garage.",
    h1: "Engine Oil Change & Preventive Maintenance in Islamabad",
    shortDescription: "Synthetic and semi-synthetic engine oil replacements, OEM filter changes, fluid level top-ups, and a 20-point visual safety check in G-11/1 Islamabad.",
    iconName: "Droplet",
    image: "/services/oil-change.webp",
    heroImage: "/services/oil-change.webp",
    heroSubtitle: "Essential Synthetic Lubrication for Thermal Defense, Mileage & Engine Protection.",
    overview: `Regular engine oil changes are the single most effective preventive maintenance routine to protect your vehicle's engine. Fresh, high-grade motor oil lubricates internal moving components, dissipates extreme combustion heat, cleans carbon deposits, and prevents metallic friction wear.

Shahzad Auto Garage in G-11/1 Golra Service Road, Islamabad provides rapid, meticulous oil change services using top-spec fully synthetic, semi-synthetic, and high-mileage lubricants tailored specifically to your vehicle's engine displacement and viscosity requirements (0W-20, 5W-30, 10W-40, 20W-50). Every oil change includes a genuine filter replacement and a complimentary multi-point vehicle safety inspection.`,
    whatWeCoverTitle: "Oil Change & Inspection Service Steps",
    whatWeCover: [
      { title: "Complete Thermal Oil Drain", desc: "Draining old degraded engine oil completely while inspecting magnetic drain plug for metal particles." },
      { title: "Viscosity-Matched Engine Oil Refill", desc: "Refilling with fresh fully synthetic or semi-synthetic oil matching exact vehicle manufacturer specifications." },
      { title: "OEM Quality Oil Filter Change", desc: "Replacing the oil filter element with a high-grade filter to ensure clean oil circulation." },
      { title: "Under-Hood Fluid Top-Ups", desc: "Checking and topping off radiator coolant, brake fluid, power steering fluid, and windshield washer fluid." },
      { title: "20-Point Visual Safety Inspection", desc: "Inspecting air filter, cabin filter, serpentine drive belt, radiator hoses, battery terminals, and tire pressure." },
      { title: "Digital Service Counter Reset", desc: "Resetting dashboard oil service indicators and attaching a clear, durable maintenance reminder sticker." }
    ],
    benefits: [
      "Protects internal engine bearings, camshafts, and pistons from friction wear",
      "Improves fuel economy and engine thermal stability under heavy city driving",
      "Keeps engine crankcase clean from harmful sludge, varnish, and carbon deposits",
      "Includes a complimentary multi-point safety check during every oil change visit"
    ],
    faqs: [
      {
        question: "How often should I change engine oil in Islamabad?",
        answer: "For fully synthetic oil, we recommend changing every 8,000 to 10,000 km or 6 months. For semi-synthetic oil, change every 5,000 km to maintain optimal lubrication."
      },
      {
        question: "Which engine oil viscosity is best for my car?",
        answer: "Viscosity depends on your vehicle make, engine age, and mileage. Modern hybrid and Japanese cars typically use 0W-20 or 5W-30, while higher-mileage engines may require 10W-40. Our technicians will guide you on the exact recommended spec."
      }
    ],
    gallery: [
      "/services/oil-change.webp",
      "/services/mechanical-services.webp",
      "/services/engine-overhauling.webp"
    ]
  }
];

export const faqsData = [
  {
    question: "What core automotive services does Shahzad Auto Garage provide in Islamabad?",
    answer: "We provide six core specialized service categories: Engine Overhauling, Brake Service & Repair, Computerized Electrical Diagnostics, Suspension Overhaul, Transmission Repair, and Synthetic Oil Changes. Each service is performed by experienced technicians using precision tools in G-11/1 Islamabad."
  },
  {
    question: "How can I book a service or consultation at Shahzad Auto Garage?",
    answer: (
      <>
        You can easily reach us by calling{' '}
        <a href="tel:+923424793753" className="text-[#E0C15A] hover:underline font-semibold">
          +92 342 4793753
        </a>{' '}
        or sending us a direct message on{' '}
        <a href="https://wa.me/923424793753" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline font-semibold">
          WhatsApp at +92 342 4793753
        </a>. You can also visit our workshop directly along Golra Service Road, G-11/1 Islamabad anytime as we are open 24/7.
      </>
    )
  },
  {
    question: "Can I call the garage before bringing my vehicle in?",
    answer: (
      <>
        Yes, absolutely! We encourage customers to call us at{' '}
        <a href="tel:+923424793753" className="text-[#E0C15A] hover:underline font-semibold">
          +92 342 4793753
        </a>{' '}
        to discuss symptoms, get preliminary advice, or check workshop availability before coming.
      </>
    )
  },
  {
    question: "Where is Shahzad Auto Garage located in Islamabad?",
    answer: (
      <>
        Our garage is conveniently located Opposite Lucky Star Cricket Stadium, G-11/1 Golra Service Road, Islamabad. You can click our{' '}
        <a href="https://share.google/w6jiCzr4mbjRdOAXS" target="_blank" rel="noopener noreferrer" className="text-[#E0C15A] hover:underline font-semibold">
          Google Maps Link
        </a>{' '}
        to open exact GPS navigation.
      </>
    )
  },
  {
    question: "Do you perform complete engine overhauls in Islamabad?",
    answer: "Yes. Our Engine Overhauling service covers complete diagnostic assessments, engine dismantling, thorough cleaning, cylinder and head inspection, precision valve/ring/bearing replacement, reassembly to factory torque specs, and pressure testing."
  },
  {
    question: "Do you offer brake inspection and rotor replacement?",
    answer: "Yes, our Brake Service includes checking pad thickness, rotor condition, brake lines, calipers, hydraulic fluid flushing, rotor inspection and replacement where needed, and diagnosing ABS or handbrake issues to ensure stopping safety."
  },
  {
    question: "Can you diagnose complex check engine lights and electrical problems?",
    answer: "Yes. We use advanced computerized OBD-II scan equipment, live data stream monitoring, and electrical testing to diagnose electronic faults, sensor failures, starter/alternator issues, and wiring problems accurately."
  },
  {
    question: "Do you perform regular synthetic oil changes?",
    answer: "Yes, we provide synthetic and semi-synthetic oil changes paired with OEM filter replacements and a complimentary multi-point visual inspection of fluids, belts, and hoses."
  },
  {
    question: "What should I do if a warning light suddenly appears on my dashboard?",
    answer: (
      <>
        If a red or amber warning light turns on, avoid heavy driving and call our specialists immediately at{' '}
        <a href="tel:+923424793753" className="text-[#E0C15A] hover:underline font-semibold">
          +92 342 4793753
        </a>{' '}
        or message us on{' '}
        <a href="https://wa.me/923424793753" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline font-semibold">
          WhatsApp
        </a>. We will guide you on whether it is safe to drive or requires immediate inspection.
      </>
    )
  },
  {
    question: "How can I get direct directions to the garage?",
    answer: (
      <>
        Click on any 'Get Directions' button on our website, or use our direct{' '}
        <a href="https://share.google/w6jiCzr4mbjRdOAXS" target="_blank" rel="noopener noreferrer" className="text-[#E0C15A] hover:underline font-semibold">
          Google Maps Link
        </a>{' '}
        to navigate straight to our workshop in G-11/1 Islamabad.
      </>
    )
  }
];

export const trustPillars = [
  {
    title: "Precision Diagnostics",
    desc: "Computerized diagnostic scan tools and physical testing to pinpoint exact issues before touching a bolt.",
    icon: "Activity"
  },
  {
    title: "Master Workmanship",
    desc: "Experienced, passionate automotive specialists who adhere strictly to manufacturer engineering standards.",
    icon: "ShieldCheck"
  },
  {
    title: "Transparent Service",
    desc: "Clear communication regarding required repairs, OEM replaced parts, and repair timelines confirmed after inspection.",
    icon: "Eye"
  },
  {
    title: "Customer First Focus",
    desc: "Building long-term client relationships through reliability, integrity, and direct garage care.",
    icon: "HeartHandshake"
  }
];

/**
 * SCHEMA GENERATOR UTILITIES FOR JSON-LD
 */
export const getAutoRepairSchema = () => ({
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "@id": "https://www.shahzadautogarage.com/#organization",
  "name": "Shahzad Auto Garage",
  "url": "https://www.shahzadautogarage.com",
  "logo": "https://www.shahzadautogarage.com/logo/shahzad-auto-garage-logo.webp",
  "image": "https://www.shahzadautogarage.com/hero-bg.webp",
  "telephone": garageInfo.phoneRaw,
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Opposite Lucky Star Cricket Stadium, G-11/1 Golra Service Road",
    "addressLocality": "Islamabad",
    "addressRegion": "Islamabad Capital Territory",
    "postalCode": "44000",
    "addressCountry": "PK"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 33.6766,
    "longitude": 72.9805
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "00:00",
      "closes": "23:59"
    }
  ],
  "areaServed": [
    { "@type": "City", "name": "Islamabad" },
    { "@type": "City", "name": "Rawalpindi" }
  ],
  "sameAs": [
    garageInfo.locationLink,
    typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.VITE_FACEBOOK_URL : null,
    typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.VITE_INSTAGRAM_URL : null
  ].filter(url => url && typeof url === 'string' && !url.includes('TODO'))
});

export const getServiceSchema = (service) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": service.title,
  "name": service.metaTitle,
  "provider": {
    "@type": "AutoRepair",
    "@id": "https://www.shahzadautogarage.com/#organization",
    "name": "Shahzad Auto Garage",
    "telephone": garageInfo.phoneRaw
  },
  "areaServed": {
    "@type": "City",
    "name": "Islamabad"
  },
  "description": service.metaDescription
});

// Flattens a string or JSX answer to plain text, so the FAQPage schema carries the
// same answer that is shown on the page.
const nodeToText = (node) => {
  if (node === null || node === undefined || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(nodeToText).join('');
  if (React.isValidElement(node)) return nodeToText(node.props.children);
  return '';
};

export const getFAQPageSchema = (faqList) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqList.map(item => ({
    "@type": "Question",
    "name": item.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": nodeToText(item.answer)
    }
  }))
});

export const getBreadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url.startsWith('http') ? item.url : `https://www.shahzadautogarage.com${item.url.startsWith('/') ? item.url : `/${item.url}`}`
  }))
});
