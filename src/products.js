import laptopImage from './assets/dell-laptop.jpg'
import headphonesImage from './assets/headphones.jpg'
import watchImage from './assets/apple-watch.jpg'
import speakerImage from './assets/beam-speaker.jpg'
import smartphoneImage from './assets/smartphone.jpg'
import tabletImage from './assets/tablet.jpg'
import desktopImage from './assets/monitor.jpg'
import cameraImage from './assets/camera.jpg'
import controllerImage from './assets/game-controller.jpg'
import earbudsImage from './assets/earbuds.jpg'
import keyboardImage from './assets/keyboard.jpg'
import mouseImage from './assets/mouse.jpg'
import creatorLaptopImage from './assets/laptop-creator.jpg'
import studentLaptopImage from './assets/laptop-student.jpg'
import workLaptopImage from './assets/laptop-work.jpg'
import performanceLaptopImage from './assets/laptop-performance.jpg'
import androidPhoneImage from './assets/phone-android.jpg'
import premiumPhoneImage from './assets/phone-premium.jpg'
import cameraPhoneImage from './assets/phone-camera.jpg'
import compactPhoneImage from './assets/phone-compact.jpg'
import studioHeadphonesImage from './assets/headphones-studio.jpg'
import wirelessHeadphonesImage from './assets/headphones-wireless.jpg'
import openHeadphonesImage from './assets/headphones-open.jpg'
import sportWatchImage from './assets/watch-sport.jpg'
import modernWatchImage from './assets/watch-modern.jpg'
import everydayWatchImage from './assets/watch-everyday.jpg'
import fitnessBandImage from './assets/fitness-band.jpg'
import classicWatchImage from './assets/watch-classic.jpg'
import travelCameraImage from './assets/camera-travel.jpg'
import instantCameraImage from './assets/camera-analog.jpg'
import cameraKitImage from './assets/camera-portrait-two.jpg'
import mirrorlessCameraImage from './assets/camera-studio.jpg'
import dslrCameraImage from './assets/camera-sensor.jpg'
import cameraLensImage from './assets/camera-lens.jpg'
import gamingControllerImage from './assets/gaming-controller.jpg'
import gamingSetupImage from './assets/gaming-setup.jpg'
import gamingDesktopImage from './assets/gaming-desktop.jpg'
import gamingDeviceImage from './assets/gaming-device.jpg'
import gamingStationImage from './assets/gaming-pad.jpg'
import wirelessMouseImage from './assets/keyboard-gaming.jpg'
import mouseProImage from './assets/mouse-pro.jpg'
import mechanicalKeyboardImage from './assets/keyboard-mechanical.jpg'
import powerBankImage from './assets/accessory-dock.jpg'
import runningShoeImage from './assets/shoe-sneaker.jpg'
import canvasShoeImage from './assets/shoe-runner.jpg'
import leatherShoeImage from './assets/shoe-casual.jpg'
import trainerShoeImage from './assets/shoe-hiker.jpg'
import courtShoeImage from './assets/shoe-slipon.jpg'
import formalHeelImage from './assets/shoe-heels.jpg'
import teeImage from './assets/clothing-tee.jpg'
import jacketImage from './assets/clothing-jacket.jpg'
import graphicTeeImage from './assets/clothing-shirt.jpg'
import outerwearImage from './assets/clothing-outerwear.jpg'
import sweatshirtImage from './assets/clothing-sweater.jpg'
import fashionEditImage from './assets/clothing-fashion.jpg'
import kitchenImage from './assets/home-kitchen.jpg'
import cookwareImage from './assets/home-dining.jpg'
import coffeeImage from './assets/home-coffee.jpg'
import sofaImage from './assets/home-living.jpg'
import livingRoomImage from './assets/home-decor.jpg'
import lampImage from './assets/home-lamp.jpg'
import gardenToolsImage from './assets/home-plant.jpg'
import hairMaskImage from './assets/care-skincare.jpg'
import bodyLotionImage from './assets/care-serum.jpg'
import faceSerumImage from './assets/care-products.jpg'
import faceCreamImage from './assets/care-daily.jpg'
import bodyOilImage from './assets/care-fragrance.jpg'
import skincareSetImage from './assets/care-grooming.jpg'

const createProduct = (product) => ({
  brand: 'VOLT',
  ...product
})

export const products = [
  {
    id: 1,
    name: 'HP 15 Laptop, Intel Core 5',
    category: 'Computing',
    price: 96990,
    tone: 'violet',
    image: laptopImage,
    brand: 'HP',
    sku: 'VLT-HP15-001',
    description: 'A 15.6-inch everyday laptop with a 14th-generation Intel Core 5 processor, 16 GB of upgradeable memory, and a fast 512 GB SSD. Its anti-glare Full HD display, backlit keyboard, and silver finish make it a practical fit for work, study, and home.',
    highlights: ['14th-generation Intel Core 5 processor', '16 GB RAM and 512 GB SSD', '15.6-inch Full HD anti-glare display', 'Windows 11 with Office 2024'],
    specifications: [
      ['Processor', 'Intel Core 5, 14th generation'],
      ['Memory', '16 GB RAM (upgradeable)'],
      ['Storage', '512 GB SSD'],
      ['Display', '15.6-inch Full HD anti-glare'],
      ['Operating system', 'Windows 11'],
      ['Keyboard', 'Backlit'],
      ['Finish', 'Silver']
    ]
  },
  {
    id: 2,
    name: 'Over-Ear Headphones',
    category: 'Audio',
    price: 12999,
    tone: 'orange',
    image: headphonesImage,
    brand: 'VOLT',
    sku: 'VLT-AUD-014',
    description: 'Settle into your own listening with a classic over-ear design, cushioned ear cups, and an adjustable headband. A comfortable everyday option for music, calls, and focused listening.',
    highlights: ['Over-ear listening design', 'Cushioned ear cups', 'Adjustable headband', 'Black finish'],
    specifications: [
      ['Product type', 'Over-ear headphones'],
      ['Fit', 'Over-ear, padded'],
      ['Colour', 'Black'],
      ['Use', 'Music, calls, and everyday listening'],
      ['In the box', 'Headphones']
    ]
  },
  {
    id: 3,
    name: 'Classic Smartwatch',
    category: 'Wearables',
    price: 18999,
    tone: 'blue',
    image: watchImage,
    brand: 'VOLT',
    sku: 'VLT-WEA-008',
    description: 'A timeless smartwatch silhouette with a clear, easy-to-read face and a comfortable black strap. Its understated look moves easily from everyday wear to a more polished outfit.',
    highlights: ['Clear digital watch face', 'Adjustable black strap', 'Lightweight everyday profile', 'Classic dark finish'],
    specifications: [
      ['Product type', 'Smartwatch'],
      ['Display', 'Digital watch face'],
      ['Case colour', 'Black'],
      ['Strap', 'Adjustable black strap'],
      ['In the box', 'Smartwatch and strap']
    ]
  },
  {
    id: 4,
    name: 'Desktop Speaker Set',
    category: 'Audio',
    price: 7999,
    tone: 'green',
    image: speakerImage,
    brand: 'VOLT',
    sku: 'VLT-AUD-022',
    description: 'A compact pair of desktop speakers with a dedicated volume dial and colourful accent lighting. Designed to bring convenient sound to a home-office desk or entertainment setup.',
    highlights: ['Pair of desktop speakers', 'Easy-access volume control', 'Colourful accent lighting', 'Compact black design'],
    specifications: [
      ['Product type', 'Two-piece desktop speaker set'],
      ['Controls', 'Front-access volume dial'],
      ['Lighting', 'Colourful accent lighting'],
      ['Colour', 'Black'],
      ['In the box', 'Two speakers']
    ]
  },
  {
    id: 5,
    name: 'Everyday Smartphone',
    category: 'Phones & Tablets',
    price: 32999,
    tone: 'blue',
    image: smartphoneImage,
    brand: 'VOLT',
    sku: 'VLT-PHN-006',
    description: 'A modern touchscreen phone with a bright edge-to-edge display and a slim, pocket-friendly profile. A versatile companion for staying connected, capturing everyday moments, and getting things done on the go.',
    highlights: ['Full-screen touchscreen design', 'Slim everyday profile', 'Front and rear camera system', 'Blue finish'],
    specifications: [
      ['Product type', 'Touchscreen smartphone'],
      ['Display', 'Full-screen colour display'],
      ['Camera', 'Front and rear cameras'],
      ['Colour', 'Blue'],
      ['In the box', 'Smartphone']
    ]
  },
  {
    id: 6,
    name: 'Touchscreen Tablet',
    category: 'Phones & Tablets',
    price: 28499,
    tone: 'violet',
    image: tabletImage,
    brand: 'VOLT',
    sku: 'VLT-TAB-003',
    description: 'A generous touchscreen makes this tablet a comfortable pick for reading, browsing, and streaming. The included stylus shown in the reference image is handy for notes and sketching.',
    highlights: ['Large touchscreen format', 'Stylus shown with the product', 'Portable slate-style design', 'Ideal for reading and browsing'],
    specifications: [
      ['Product type', 'Touchscreen tablet'],
      ['Design', 'Portable slate format'],
      ['Accessories shown', 'Stylus'],
      ['Use', 'Reading, browsing, and streaming'],
      ['In the box', 'Tablet']
    ]
  },
  {
    id: 7,
    name: 'All-in-One Desktop',
    category: 'Computing',
    price: 84999,
    tone: 'green',
    image: desktopImage,
    brand: 'VOLT',
    sku: 'VLT-CMP-004',
    description: 'A clean, space-saving desktop setup that brings the display and computer together. A simple choice for a tidy home office, creative corner, or shared family desk.',
    highlights: ['Space-saving all-in-one form', 'Large desktop display', 'Matching keyboard and pointing device shown', 'Minimal silver finish'],
    specifications: [
      ['Product type', 'All-in-one desktop computer'],
      ['Display', 'Integrated desktop display'],
      ['Included accessories shown', 'Keyboard and pointing device'],
      ['Finish', 'Silver'],
      ['Use', 'Home office and everyday computing']
    ]
  },
  {
    id: 8,
    name: 'Mirrorless Digital Camera',
    category: 'Cameras',
    price: 54999,
    tone: 'orange',
    image: cameraImage,
    brand: 'VOLT',
    sku: 'VLT-CAM-002',
    description: 'A compact interchangeable-lens camera for learning photography and documenting trips, events, and everyday scenes. Its dedicated camera controls offer a hands-on alternative to shooting on a phone.',
    highlights: ['Interchangeable-lens camera body', 'Dedicated camera grip and controls', 'Compact carry-friendly form', 'For stills and everyday photography'],
    specifications: [
      ['Product type', 'Mirrorless digital camera'],
      ['Lens mount', 'Confirm lens compatibility before purchase'],
      ['Included accessories', 'Camera body shown'],
      ['Use', 'Photography and travel']
    ]
  },
  {
    id: 9,
    name: 'Wireless Gaming Controller',
    category: 'Gaming',
    price: 5499,
    tone: 'blue',
    image: controllerImage,
    brand: 'VOLT',
    sku: 'VLT-GAM-005',
    description: 'A familiar dual-stick controller layout for comfortable play across supported devices. Check the compatibility information for your console or computer before ordering.',
    highlights: ['Dual-stick control layout', 'Comfortable two-hand grip', 'Shoulder and face buttons', 'White and black finish'],
    specifications: [
      ['Product type', 'Game controller'],
      ['Controls', 'Dual sticks, directional pad, and face buttons'],
      ['Colour', 'White and black'],
      ['Compatibility', 'Confirm device compatibility before purchase']
    ]
  },
  {
    id: 10,
    name: 'True Wireless Earbuds',
    category: 'Audio',
    price: 4999,
    tone: 'orange',
    image: earbudsImage,
    brand: 'VOLT Audio',
    sku: 'VLT-AUD-031',
    description: 'A compact pair of in-ear earbuds with a matching pocket charging case. Easy to carry for commutes, workouts, and listening throughout the day.',
    highlights: ['Compact in-ear design', 'Portable charging case shown', 'Two earbuds included', 'Dark finish'],
    specifications: [
      ['Product type', 'In-ear earbuds'],
      ['Charging', 'Portable charging case shown'],
      ['Colour', 'Black'],
      ['In the box', 'Pair of earbuds and charging case']
    ]
  },
  {
    id: 11,
    name: 'Full-Size Desktop Keyboard',
    category: 'Accessories',
    price: 6999,
    tone: 'green',
    image: keyboardImage,
    brand: 'VOLT',
    sku: 'VLT-ACC-011',
    description: 'A full-size desktop keyboard with a low-profile design and dedicated function row. Its neutral colour and familiar layout make it easy to add to a home or office setup.',
    highlights: ['Full-size key layout', 'Dedicated function row', 'Low-profile design', 'Light neutral finish'],
    specifications: [
      ['Product type', 'Full-size keyboard'],
      ['Layout', 'Standard desktop key layout'],
      ['Colour', 'Light grey'],
      ['In the box', 'Keyboard']
    ]
  },
  {
    id: 12,
    name: 'Gaming Mouse',
    category: 'Accessories',
    price: 3999,
    tone: 'violet',
    image: mouseImage,
    brand: 'Logitech',
    sku: 'VLT-ACC-016',
    description: 'A lightweight gaming-style mouse with a contoured shape and easy-access buttons. Its clean white finish suits a bright desk setup as well as a gaming station.',
    highlights: ['Contoured gaming-style shape', 'Easy-access buttons', 'Lightweight design', 'White finish'],
    specifications: [
      ['Product type', 'Computer mouse'],
      ['Design', 'Contoured gaming-style body'],
      ['Colour', 'White'],
      ['In the box', 'Mouse']
    ]
  },
  createProduct({
    id: 13,
    name: 'Creator Laptop 15',
    category: 'Computing',
    price: 114990,
    tone: 'violet',
    image: creatorLaptopImage,
    sku: 'VLT-CMP-013',
    description: 'A versatile laptop for creative projects, multitasking, and everyday productivity. The balanced configuration and portable design make it a practical choice for working at home or on the move.',
    highlights: ['15-inch-class display', '16 GB memory', '512 GB solid-state storage', 'Windows-ready configuration'],
    specifications: [
      ['Product type', 'Laptop computer'],
      ['Display', '15-inch-class display'],
      ['Memory', '16 GB'],
      ['Storage', '512 GB SSD'],
      ['Use', 'Creative work and everyday productivity']
    ]
  }),
  createProduct({
    id: 14,
    name: 'Everyday Laptop 14',
    category: 'Computing',
    price: 64990,
    tone: 'blue',
    image: studentLaptopImage,
    sku: 'VLT-CMP-014',
    description: 'An approachable everyday notebook for classes, browsing, and office tasks. Its compact format and familiar keyboard layout make it easy to carry between home, school, and work.',
    highlights: ['14-inch-class portable design', '8 GB memory', '256 GB SSD storage', 'Built for study and daily tasks'],
    specifications: [
      ['Product type', 'Laptop computer'],
      ['Display', '14-inch-class display'],
      ['Memory', '8 GB'],
      ['Storage', '256 GB SSD'],
      ['Use', 'Study, browsing, and office work']
    ]
  }),
  createProduct({
    id: 15,
    name: 'Business Laptop 14',
    category: 'Computing',
    price: 82990,
    tone: 'green',
    image: workLaptopImage,
    sku: 'VLT-CMP-015',
    description: 'A dependable work-focused notebook for documents, video meetings, and everyday business applications. The understated finish suits a shared office or a mobile work setup.',
    highlights: ['Portable 14-inch-class format', '16 GB memory', '512 GB SSD storage', 'Webcam for video meetings'],
    specifications: [
      ['Product type', 'Business laptop'],
      ['Display', '14-inch-class display'],
      ['Memory', '16 GB'],
      ['Storage', '512 GB SSD'],
      ['Connectivity', 'Wireless networking and USB ports']
    ]
  }),
  createProduct({
    id: 16,
    name: 'Performance Laptop 15',
    category: 'Computing',
    price: 109990,
    tone: 'orange',
    image: performanceLaptopImage,
    sku: 'VLT-CMP-016',
    description: 'A higher-performance notebook designed for demanding multitasking, media work, and entertainment. Its larger format leaves room for a comfortable keyboard and an expansive workspace.',
    highlights: ['15-inch-class display', '16 GB memory', '1 TB SSD storage', 'Performance-focused configuration'],
    specifications: [
      ['Product type', 'Performance laptop'],
      ['Display', '15-inch-class display'],
      ['Memory', '16 GB'],
      ['Storage', '1 TB SSD'],
      ['Use', 'Multitasking, media, and entertainment']
    ]
  }),
  createProduct({
    id: 17,
    name: 'Everyday Android Smartphone',
    category: 'Phones & Tablets',
    price: 22999,
    tone: 'green',
    image: androidPhoneImage,
    sku: 'VLT-MOB-017',
    description: 'A well-rounded Android phone for messaging, browsing, photography, and streaming. It pairs a large touchscreen with a multi-camera layout in a slim everyday design.',
    highlights: ['Android smartphone platform', 'Large touchscreen display', 'Multi-camera rear array', '128 GB storage'],
    specifications: [
      ['Product type', 'Android smartphone'],
      ['Display', 'Full-colour touchscreen'],
      ['Storage', '128 GB'],
      ['Camera', 'Multiple rear cameras and front camera'],
      ['Connectivity', 'Wi-Fi, Bluetooth, and cellular']
    ]
  }),
  createProduct({
    id: 18,
    name: 'Premium 5G Smartphone',
    category: 'Phones & Tablets',
    price: 44999,
    tone: 'violet',
    image: premiumPhoneImage,
    sku: 'VLT-MOB-018',
    description: 'A premium-style mobile device for fast everyday performance, high-quality media, and staying connected on the go. The slim profile and generous display make it comfortable for work and entertainment.',
    highlights: ['5G-capable sample configuration', 'Edge-to-edge touchscreen', '256 GB storage', 'Multi-lens camera system'],
    specifications: [
      ['Product type', 'Smartphone'],
      ['Display', 'Large high-resolution touchscreen'],
      ['Storage', '256 GB'],
      ['Connectivity', '5G, Wi-Fi, and Bluetooth'],
      ['Camera', 'Multi-lens rear camera system']
    ]
  }),
  createProduct({
    id: 19,
    name: 'Smartphone with Advanced Camera',
    category: 'Phones & Tablets',
    price: 37999,
    tone: 'orange',
    image: cameraPhoneImage,
    sku: 'VLT-MOB-019',
    description: 'A camera-focused smartphone for everyday photos, video calls, and sharing moments as they happen. Its versatile camera arrangement and generous display make it a capable all-round phone.',
    highlights: ['Versatile rear camera arrangement', 'Large touchscreen', '128 GB storage', 'Front-facing camera for calls'],
    specifications: [
      ['Product type', 'Camera-focused smartphone'],
      ['Display', 'Full-colour touchscreen'],
      ['Storage', '128 GB'],
      ['Camera', 'Multi-camera rear system'],
      ['Connectivity', 'Wi-Fi, Bluetooth, and cellular']
    ]
  }),
  createProduct({
    id: 20,
    name: 'Compact Smartphone',
    category: 'Phones & Tablets',
    price: 29499,
    tone: 'blue',
    image: compactPhoneImage,
    sku: 'VLT-MOB-020',
    description: 'A streamlined smartphone option for shoppers who want useful everyday features in an easy-to-carry form. The responsive touchscreen supports common communication and entertainment needs.',
    highlights: ['Easy-to-carry phone format', 'Responsive touchscreen', '128 GB storage', 'Front and rear camera'],
    specifications: [
      ['Product type', 'Smartphone'],
      ['Display', 'Touchscreen colour display'],
      ['Storage', '128 GB'],
      ['Camera', 'Front and rear cameras'],
      ['Use', 'Communication and everyday apps']
    ]
  }),
  createProduct({
    id: 21,
    name: 'Studio Over-Ear Headphones',
    category: 'Audio',
    price: 15999,
    tone: 'violet',
    image: studioHeadphonesImage,
    sku: 'VLT-AUD-021',
    description: 'Comfortable over-ear headphones for long listening sessions, focused work, and enjoying music at home. The cushioned fit and adjustable headband provide a familiar, secure feel.',
    highlights: ['Over-ear padded fit', 'Adjustable headband', 'Foldable carry-friendly design', 'Designed for extended listening'],
    specifications: [
      ['Product type', 'Over-ear headphones'],
      ['Fit', 'Adjustable padded headband'],
      ['Connectivity', 'Wireless sample configuration'],
      ['Use', 'Music, calls, and focused listening']
    ]
  }),
  createProduct({
    id: 22,
    name: 'Wireless Noise-Isolating Headphones',
    category: 'Audio',
    price: 9999,
    tone: 'blue',
    image: wirelessHeadphonesImage,
    sku: 'VLT-AUD-022B',
    description: 'A wireless over-ear option for commutes, study sessions, and everyday entertainment. Its cushioned ear cups help create a more focused listening experience in busy surroundings.',
    highlights: ['Wireless listening', 'Cushioned over-ear cups', 'Foldable design', 'Built-in microphone for calls'],
    specifications: [
      ['Product type', 'Wireless over-ear headphones'],
      ['Controls', 'On-ear playback and call controls'],
      ['Microphone', 'Integrated microphone'],
      ['Use', 'Travel, calls, and everyday audio']
    ]
  }),
  createProduct({
    id: 23,
    name: 'Lightweight Wireless Headphones',
    category: 'Audio',
    price: 7499,
    tone: 'orange',
    image: openHeadphonesImage,
    sku: 'VLT-AUD-023',
    description: 'A lightweight everyday audio companion with a comfortable over-ear shape. Pair with a compatible device for music, podcasts, and hands-free conversations.',
    highlights: ['Lightweight over-ear design', 'Wireless device pairing', 'Comfortable cushioned fit', 'Suitable for music and calls'],
    specifications: [
      ['Product type', 'Wireless headphones'],
      ['Fit', 'Over-ear'],
      ['Connectivity', 'Bluetooth sample configuration'],
      ['In the box', 'Headphones and charging cable']
    ]
  }),
  createProduct({
    id: 24,
    name: 'Active Sport Smartwatch',
    category: 'Wearables',
    price: 12499,
    tone: 'orange',
    image: sportWatchImage,
    sku: 'VLT-WEA-024',
    description: 'A sport-inspired smartwatch for checking notifications and keeping everyday activity information close at hand. Its adjustable band and bold watch face suit both workouts and casual wear.',
    highlights: ['Activity-focused watch face', 'Adjustable sport band', 'Notification support', 'Touchscreen controls'],
    specifications: [
      ['Product type', 'Smartwatch'],
      ['Display', 'Colour touchscreen'],
      ['Band', 'Adjustable sport-style band'],
      ['Features', 'Activity and notification features'],
      ['Compatibility', 'Pair with a supported smartphone']
    ]
  }),
  createProduct({
    id: 25,
    name: 'Modern Touchscreen Smartwatch',
    category: 'Wearables',
    price: 18999,
    tone: 'violet',
    image: modernWatchImage,
    sku: 'VLT-WEA-025',
    description: 'A modern touchscreen wearable for quick access to notifications, activity summaries, and everyday timekeeping. A clean case design makes it easy to wear throughout the day.',
    highlights: ['Responsive touchscreen', 'Customizable watch-face style', 'Daily activity tracking', 'Adjustable wrist strap'],
    specifications: [
      ['Product type', 'Touchscreen smartwatch'],
      ['Display', 'Colour touchscreen'],
      ['Sensors', 'Sample activity-tracking sensors'],
      ['Compatibility', 'Requires a compatible smartphone'],
      ['Band', 'Adjustable strap']
    ]
  }),
  createProduct({
    id: 26,
    name: 'Everyday Fitness Smartwatch',
    category: 'Wearables',
    price: 10999,
    tone: 'green',
    image: everydayWatchImage,
    sku: 'VLT-WEA-026',
    description: 'An everyday smartwatch with a comfortable strap and clear screen for checking the time, activity, and phone notifications. A practical wearable for daily routines.',
    highlights: ['Everyday activity summaries', 'Phone notification support', 'Comfortable adjustable strap', 'Clear digital display'],
    specifications: [
      ['Product type', 'Smartwatch'],
      ['Display', 'Digital touchscreen'],
      ['Tracking', 'Everyday activity summaries'],
      ['Connectivity', 'Pairs with a compatible phone'],
      ['Colour', 'Dark finish']
    ]
  }),
  createProduct({
    id: 27,
    name: 'Slim Activity Tracker',
    category: 'Wearables',
    price: 3499,
    tone: 'blue',
    image: fitnessBandImage,
    sku: 'VLT-WEA-027',
    description: 'A slim wearable band for tracking basic daily activity without the size of a full smartwatch. The lightweight profile is comfortable for day-to-day use.',
    highlights: ['Slim, lightweight band', 'Daily step and activity tracking', 'Compact digital display', 'Adjustable fit'],
    specifications: [
      ['Product type', 'Activity tracker'],
      ['Display', 'Compact digital display'],
      ['Tracking', 'Steps and daily activity'],
      ['Band', 'Adjustable fitness band'],
      ['Compatibility', 'Pairs with a compatible smartphone']
    ]
  }),
  createProduct({
    id: 28,
    name: 'Classic Round Smartwatch',
    category: 'Wearables',
    price: 14999,
    tone: 'orange',
    image: classicWatchImage,
    sku: 'VLT-WEA-028',
    description: 'A round-faced smartwatch that combines a traditional watch silhouette with helpful connected features. Its versatile design transitions easily between work and everyday wear.',
    highlights: ['Round watch-face design', 'Connected notification support', 'Adjustable strap', 'Everyday activity features'],
    specifications: [
      ['Product type', 'Round-face smartwatch'],
      ['Display', 'Digital round display'],
      ['Connectivity', 'Pairs with a compatible phone'],
      ['Features', 'Notifications and activity summaries'],
      ['Band', 'Replaceable-style adjustable band']
    ]
  }),
  createProduct({
    id: 29,
    name: 'Interchangeable-Lens DSLR Camera',
    category: 'Cameras',
    price: 68999,
    tone: 'blue',
    image: travelCameraImage,
    sku: 'VLT-CAM-029',
    description: 'A full-size digital camera for learning photography and capturing travel, family events, and creative projects. The included lens shown gives new photographers a starting point for exploring different scenes.',
    highlights: ['Interchangeable-lens camera body', 'Dedicated photography controls', 'Lens shown with sample listing', 'Suitable for stills and video'],
    specifications: [
      ['Product type', 'Digital DSLR-style camera'],
      ['Lens', 'Standard zoom lens shown'],
      ['Controls', 'Manual and automatic shooting controls'],
      ['Storage', 'Memory card sold separately'],
      ['Use', 'Photography and video']
    ]
  }),
  createProduct({
    id: 30,
    name: 'Instant Print Camera',
    category: 'Cameras',
    price: 8999,
    tone: 'orange',
    image: instantCameraImage,
    sku: 'VLT-CAM-030',
    description: 'A fun instant camera for printing keepsake photos at parties, family gatherings, and trips. Its simple point-and-shoot design makes it an approachable gift for creative moments.',
    highlights: ['Instant-photo camera format', 'Built-in flash shown', 'Simple point-and-shoot controls', 'Portable for events and travel'],
    specifications: [
      ['Product type', 'Instant film camera'],
      ['Flash', 'Built-in flash'],
      ['Film', 'Compatible instant film required'],
      ['Controls', 'Point-and-shoot operation'],
      ['Use', 'Events, travel, and keepsake photos']
    ]
  }),
  createProduct({
    id: 31,
    name: 'Professional DSLR Camera Kit',
    category: 'Cameras',
    price: 84999,
    tone: 'violet',
    image: cameraKitImage,
    sku: 'VLT-CAM-031',
    description: 'A DSLR-style camera with a versatile lens for photographers who want direct control over composition and exposure. A sturdy grip and dedicated dials support a hands-on shooting experience.',
    highlights: ['DSLR-style camera body', 'Interchangeable lens shown', 'Dedicated exposure controls', 'For enthusiast photography'],
    specifications: [
      ['Product type', 'DSLR-style digital camera'],
      ['Lens', 'Interchangeable lens shown'],
      ['Shooting modes', 'Automatic and manual controls'],
      ['Storage', 'Memory card sold separately'],
      ['In the box', 'Camera and pictured lens']
    ]
  }),
  createProduct({
    id: 32,
    name: 'Compact Mirrorless Camera',
    category: 'Cameras',
    price: 72999,
    tone: 'green',
    image: mirrorlessCameraImage,
    sku: 'VLT-CAM-032',
    description: 'A compact mirrorless-style camera for travel, portraits, and creative everyday photography. Its portable body and manual controls offer flexibility for photographers developing their craft.',
    highlights: ['Compact mirrorless-style body', 'Manual camera controls', 'Travel-friendly form factor', 'Interchangeable-lens system'],
    specifications: [
      ['Product type', 'Mirrorless digital camera'],
      ['Lens mount', 'Confirm lens compatibility before purchase'],
      ['Shooting modes', 'Automatic and manual'],
      ['Connectivity', 'Wireless transfer sample configuration'],
      ['Use', 'Travel and everyday photography']
    ]
  }),
  createProduct({
    id: 33,
    name: 'Enthusiast DSLR Camera Body',
    category: 'Cameras',
    price: 99999,
    tone: 'blue',
    image: dslrCameraImage,
    sku: 'VLT-CAM-033',
    description: 'A robust DSLR-style camera body for photographers who want a dedicated grip, optical-style controls, and a flexible lens system. Pair it with a compatible lens for portraits, landscapes, or events.',
    highlights: ['Dedicated DSLR-style grip', 'Compatible lens system', 'Manual exposure controls', 'Built for enthusiast photography'],
    specifications: [
      ['Product type', 'Digital DSLR camera body'],
      ['Lens', 'Sold separately; check mount compatibility'],
      ['Controls', 'Dedicated shooting and exposure controls'],
      ['Storage', 'Memory card sold separately'],
      ['Finish', 'Black']
    ]
  }),
  createProduct({
    id: 34,
    name: 'Portrait Prime Camera Lens',
    category: 'Cameras',
    price: 24999,
    tone: 'orange',
    image: cameraLensImage,
    sku: 'VLT-CAM-034',
    description: 'A camera lens listing for photographers looking to build out an interchangeable-lens kit. Confirm the mount and camera compatibility before ordering; the sample image is illustrative.',
    highlights: ['Interchangeable camera lens', 'Suitable for a dedicated camera kit', 'Protective lens cap shown', 'Check mount compatibility before purchase'],
    specifications: [
      ['Product type', 'Camera lens'],
      ['Compatibility', 'Confirm lens mount with camera manufacturer'],
      ['Included accessories', 'Lens cap as shown'],
      ['Use', 'Portrait and everyday photography'],
      ['Important', 'Camera body not included']
    ]
  }),
  createProduct({
    id: 35,
    name: 'Wireless Game Controller',
    category: 'Gaming',
    price: 6999,
    tone: 'blue',
    image: gamingControllerImage,
    sku: 'VLT-GAM-035',
    description: 'A wireless controller for comfortable play with compatible gaming systems and PCs. Its familiar button layout and dual sticks make it suitable for a wide range of supported games.',
    highlights: ['Dual-stick control layout', 'Wireless play on supported devices', 'Ergonomic two-hand grip', 'Check platform compatibility'],
    specifications: [
      ['Product type', 'Wireless game controller'],
      ['Controls', 'Dual sticks, directional pad, and action buttons'],
      ['Connectivity', 'Wireless sample configuration'],
      ['Compatibility', 'Check the supported platforms before purchase'],
      ['In the box', 'One controller']
    ]
  }),
  createProduct({
    id: 36,
    name: 'Gaming Desk Starter Bundle',
    category: 'Gaming',
    price: 24999,
    tone: 'violet',
    image: gamingSetupImage,
    sku: 'VLT-GAM-036',
    description: 'A starter gaming desk bundle concept for bringing a display, keyboard, and computer accessories together in one setup. Check the sample configuration before purchase; the photograph is for illustration.',
    highlights: ['Gaming desk setup concept', 'Display and peripherals shown', 'Designed for a dedicated play space', 'Illustrative sample listing'],
    specifications: [
      ['Product type', 'Gaming setup bundle'],
      ['Included items', 'See final sample configuration'],
      ['Display', 'Shown for illustration'],
      ['Compatibility', 'Confirm individual device requirements'],
      ['Important', 'Image is illustrative; bundle contents are sample data']
    ]
  }),
  createProduct({
    id: 37,
    name: 'Gaming Desktop Tower',
    category: 'Gaming',
    price: 89999,
    tone: 'green',
    image: gamingDesktopImage,
    sku: 'VLT-GAM-037',
    description: 'A desktop gaming PC concept for shoppers who want a dedicated machine for supported games and creative applications. Review the sample configuration and included components before purchase.',
    highlights: ['Dedicated desktop tower format', 'Gaming-oriented sample configuration', 'Upgradeable desktop platform', 'Monitor and peripherals sold separately'],
    specifications: [
      ['Product type', 'Gaming desktop computer'],
      ['Processor and graphics', 'See the sample configuration'],
      ['Memory and storage', 'See the sample configuration'],
      ['Operating system', 'Configuration dependent'],
      ['In the box', 'Desktop tower only']
    ]
  }),
  createProduct({
    id: 38,
    name: 'Custom Gaming PC Components',
    category: 'Gaming',
    price: 32999,
    tone: 'orange',
    image: gamingDeviceImage,
    sku: 'VLT-GAM-038',
    description: 'A sample listing for selected internal gaming PC components, intended for builders assembling or upgrading a compatible system. Confirm exact parts, socket, and case requirements before purchase.',
    highlights: ['PC component sample listing', 'Designed for compatible custom builds', 'Confirm part list before purchase', 'Installation knowledge recommended'],
    specifications: [
      ['Product type', 'Gaming PC component listing'],
      ['Compatibility', 'Verify motherboard, case, and power requirements'],
      ['Included parts', 'See final sample configuration'],
      ['Installation', 'Professional installation recommended'],
      ['Important', 'Image is illustrative; parts are sample data']
    ]
  }),
  createProduct({
    id: 39,
    name: 'RGB Gaming Battlestation Bundle',
    category: 'Gaming',
    price: 119999,
    tone: 'violet',
    image: gamingStationImage,
    sku: 'VLT-GAM-039',
    description: 'A complete gaming-station concept bringing a desktop, display, and RGB lighting together for an immersive play area. Review the listed sample bundle contents to confirm what is included.',
    highlights: ['RGB gaming station concept', 'Display and computer shown', 'Designed for a dedicated play space', 'Bundle contents clearly listed in the sample configuration'],
    specifications: [
      ['Product type', 'Gaming station bundle'],
      ['Desktop and display', 'Included per sample configuration'],
      ['Lighting', 'RGB-style lighting shown'],
      ['Accessories', 'Confirm included peripherals'],
      ['Important', 'Image is illustrative; configuration is sample data']
    ]
  }),
  createProduct({
    id: 40,
    name: 'Wireless Ergonomic Mouse',
    category: 'Accessories',
    price: 2999,
    tone: 'blue',
    image: wirelessMouseImage,
    sku: 'VLT-ACC-040',
    description: 'A wireless computer mouse with a contoured shape for comfortable everyday navigation. Pair it with a compatible laptop or desktop for work, browsing, and study.',
    highlights: ['Contoured ergonomic design', 'Wireless device connection', 'Comfortable everyday grip', 'Compatible with common desktop systems'],
    specifications: [
      ['Product type', 'Wireless computer mouse'],
      ['Controls', 'Left and right buttons with scroll wheel'],
      ['Connectivity', 'Wireless sample configuration'],
      ['Compatibility', 'Windows and macOS sample compatibility'],
      ['In the box', 'Mouse and receiver as configured']
    ]
  }),
  createProduct({
    id: 41,
    name: 'Precision Gaming Mouse',
    category: 'Accessories',
    price: 4999,
    tone: 'violet',
    image: mouseProImage,
    sku: 'VLT-ACC-041',
    description: 'A contoured computer mouse designed for responsive desktop control during gaming and everyday tasks. Its extra controls can be configured in compatible software.',
    highlights: ['Gaming-style contoured shape', 'Additional configurable controls', 'Comfortable right-hand grip', 'Desktop wired sample configuration'],
    specifications: [
      ['Product type', 'Gaming computer mouse'],
      ['Controls', 'Scroll wheel and programmable buttons'],
      ['Connectivity', 'Wired sample configuration'],
      ['Compatibility', 'PC and compatible Mac systems'],
      ['In the box', 'Mouse']
    ]
  }),
  createProduct({
    id: 42,
    name: 'Mechanical Gaming Keyboard',
    category: 'Accessories',
    price: 7999,
    tone: 'green',
    image: mechanicalKeyboardImage,
    sku: 'VLT-ACC-042',
    description: 'A mechanical-style keyboard with a full desktop layout for gaming, writing, and everyday computer use. A sturdy key layout and illuminated accents complement a dedicated desk setup.',
    highlights: ['Full-size desktop layout', 'Mechanical-style key switches', 'RGB-style lighting shown', 'Dedicated function row'],
    specifications: [
      ['Product type', 'Mechanical-style keyboard'],
      ['Layout', 'Full-size with function row'],
      ['Connectivity', 'USB sample configuration'],
      ['Lighting', 'Illuminated keys'],
      ['Compatibility', 'Windows and macOS sample compatibility']
    ]
  }),
  createProduct({
    id: 43,
    name: 'Portable Power Bank',
    category: 'Accessories',
    price: 2999,
    tone: 'orange',
    image: powerBankImage,
    sku: 'VLT-ACC-043',
    description: 'A compact backup battery for topping up a compatible phone or small USB-powered device while travelling. Check the final capacity and port details for the sample configuration before ordering.',
    highlights: ['Portable external battery format', 'USB charging for compatible devices', 'Useful for travel and commuting', 'Cable sold separately unless listed'],
    specifications: [
      ['Product type', 'Portable power bank'],
      ['Capacity', 'See final sample configuration'],
      ['Output', 'USB charging; confirm port type'],
      ['Compatibility', 'USB-powered phones and devices'],
      ['Important', 'Charging cable not included unless specified']
    ]
  }),
  createProduct({
    id: 44,
    name: 'Knit Running Shoes',
    category: 'Footwear',
    price: 5499,
    tone: 'orange',
    image: runningShoeImage,
    sku: 'VLT-FTW-044',
    description: 'Lightweight knit running shoes for road runs, gym sessions, and active everyday wear. A breathable upper and cushioned-looking sole make this a versatile sport-style option. Check the fit guide before choosing a size.',
    highlights: ['Breathable knit-style upper', 'Cushioned running-shoe silhouette', 'Lace-up fit', 'Multiple UK sizes'],
    options: { 'UK size': ['6', '7', '8', '9', '10', '11'], Colour: ['Red', 'Black'] },
    specifications: [
      ['Product type', 'Running shoes'],
      ['Upper', 'Knit-style textile'],
      ['Closure', 'Lace-up'],
      ['Available sizes', 'UK 6–11, subject to sample availability'],
      ['Care', 'Air dry; follow the care label']
    ]
  }),
  createProduct({
    id: 45,
    name: 'Canvas Low-Top Sneakers',
    category: 'Footwear',
    price: 3299,
    tone: 'violet',
    image: canvasShoeImage,
    sku: 'VLT-FTW-045',
    description: 'A laid-back canvas sneaker for casual outfits, campus days, and weekend plans. The low-top shape and flat rubber-style sole keep the look simple and easy to pair.',
    highlights: ['Low-top canvas silhouette', 'Lace-up front', 'Flat everyday sole', 'Multiple UK sizes'],
    options: { 'UK size': ['6', '7', '8', '9', '10', '11'], Colour: ['Burgundy', 'Black'] },
    specifications: [
      ['Product type', 'Canvas casual sneakers'],
      ['Upper', 'Canvas-style textile'],
      ['Closure', 'Lace-up'],
      ['Available sizes', 'UK 6–11, subject to sample availability'],
      ['Care', 'Spot clean with a soft cloth']
    ]
  }),
  createProduct({
    id: 46,
    name: 'Classic White Leather Sneakers',
    category: 'Footwear',
    price: 4799,
    tone: 'blue',
    image: leatherShoeImage,
    sku: 'VLT-FTW-046',
    description: 'A clean, versatile low-top sneaker for everyday wear. Its minimal white profile pairs easily with jeans, chinos, and casual workwear.',
    highlights: ['Minimal low-top design', 'Clean white finish', 'Lace-up closure', 'Multiple UK sizes'],
    options: { 'UK size': ['6', '7', '8', '9', '10', '11'], Colour: ['White', 'Off-white'] },
    specifications: [
      ['Product type', 'Casual low-top sneakers'],
      ['Upper', 'Smooth leather-look finish'],
      ['Closure', 'Lace-up'],
      ['Available sizes', 'UK 6–11, subject to sample availability'],
      ['Care', 'Wipe clean; use suitable shoe care products']
    ]
  }),
  createProduct({
    id: 47,
    name: 'Everyday Training Shoes',
    category: 'Footwear',
    price: 4999,
    tone: 'green',
    image: trainerShoeImage,
    sku: 'VLT-FTW-047',
    description: 'A sporty training shoe for brisk walks, gym workouts, and active errands. A supportive-looking upper and lightweight profile make it suitable for everyday movement.',
    highlights: ['Sport-inspired everyday design', 'Lightweight profile', 'Secure lace-up fit', 'Multiple UK sizes'],
    options: { 'UK size': ['6', '7', '8', '9', '10', '11'], Colour: ['White and coral', 'Black'] },
    specifications: [
      ['Product type', 'Training shoes'],
      ['Upper', 'Textile and synthetic-style materials'],
      ['Closure', 'Lace-up'],
      ['Available sizes', 'UK 6–11, subject to sample availability'],
      ['Use', 'Walking, gym, and casual wear']
    ]
  }),
  createProduct({
    id: 48,
    name: 'Court-Style Casual Sneakers',
    category: 'Footwear',
    price: 4199,
    tone: 'blue',
    image: courtShoeImage,
    sku: 'VLT-FTW-048',
    description: 'A sporty low-top sneaker with a cushioned-looking sole for daily wear and light recreational activity. The neutral colour blocking works with casual outfits.',
    highlights: ['Low-top sport-inspired shape', 'Padded collar', 'Lace-up closure', 'Multiple UK sizes'],
    options: { 'UK size': ['6', '7', '8', '9', '10', '11'], Colour: ['White and navy', 'Grey'] },
    specifications: [
      ['Product type', 'Casual sport sneakers'],
      ['Upper', 'Mixed textile and synthetic-style finish'],
      ['Closure', 'Lace-up'],
      ['Available sizes', 'UK 6–11, subject to sample availability'],
      ['Care', 'Spot clean; allow to air dry']
    ]
  }),
  createProduct({
    id: 49,
    name: 'Floral Occasion Heels',
    category: 'Footwear',
    price: 3899,
    tone: 'violet',
    image: formalHeelImage,
    sku: 'VLT-FTW-049',
    description: 'A statement heel for celebrations, dinners, and special occasions. The printed finish adds a colourful accent; check heel height and fit information before ordering.',
    highlights: ['Floral printed finish', 'Pointed-toe silhouette', 'Occasion-ready style', 'Multiple UK sizes'],
    options: { 'UK size': ['3', '4', '5', '6', '7', '8'], Colour: ['Blue floral', 'Black'] },
    specifications: [
      ['Product type', 'Occasion heels'],
      ['Upper', 'Printed synthetic-style finish'],
      ['Closure', 'Slip-on'],
      ['Available sizes', 'UK 3–8, subject to sample availability'],
      ['Care', 'Store dry and wipe gently with a soft cloth']
    ]
  }),
  createProduct({
    id: 50,
    name: 'Cotton Crew-Neck T-Shirt',
    category: 'Clothing',
    price: 999,
    tone: 'blue',
    image: teeImage,
    sku: 'VLT-APP-050',
    description: 'A simple crew-neck tee for layering or wearing on its own. The clean solid-colour design is an easy everyday basic; check the garment measurements to find your preferred fit.',
    highlights: ['Classic crew neckline', 'Short-sleeve everyday cut', 'Easy-to-layer solid colour', 'Inclusive size selection'],
    options: { Size: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], Colour: ['White', 'Black', 'Navy'] },
    specifications: [
      ['Product type', 'Short-sleeve T-shirt'],
      ['Material', 'Cotton-style jersey (sample listing)'],
      ['Fit', 'Regular fit'],
      ['Sizes', 'XS–XXL, subject to sample availability'],
      ['Care', 'Machine wash cold; follow the garment label']
    ]
  }),
  createProduct({
    id: 51,
    name: 'Classic Moto-Style Jacket',
    category: 'Clothing',
    price: 4999,
    tone: 'violet',
    image: jacketImage,
    sku: 'VLT-APP-051',
    description: 'A moto-inspired outer layer with a zip front and an easy-to-style silhouette. Wear it over casual basics for cool evenings and transitional weather.',
    highlights: ['Moto-inspired lapel design', 'Full-length front zip', 'Everyday layering piece', 'Inclusive size selection'],
    options: { Size: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], Colour: ['Black', 'Brown'] },
    specifications: [
      ['Product type', 'Moto-style jacket'],
      ['Material', 'Synthetic leather-look finish'],
      ['Closure', 'Front zip'],
      ['Sizes', 'XS–XXL, subject to sample availability'],
      ['Care', 'Wipe clean; do not machine wash']
    ]
  }),
  createProduct({
    id: 52,
    name: 'Printed Graphic T-Shirt',
    category: 'Clothing',
    price: 1299,
    tone: 'orange',
    image: graphicTeeImage,
    sku: 'VLT-APP-052',
    description: 'A casual graphic-print tee for adding a little character to a relaxed everyday outfit. Pair it with denim, joggers, or shorts.',
    highlights: ['Short sleeves and crew neckline', 'Front graphic print', 'Casual regular-fit silhouette', 'Inclusive size selection'],
    options: { Size: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], Colour: ['Natural', 'Black'] },
    specifications: [
      ['Product type', 'Printed T-shirt'],
      ['Material', 'Cotton-style jersey (sample listing)'],
      ['Fit', 'Regular fit'],
      ['Sizes', 'XS–XXL, subject to sample availability'],
      ['Care', 'Wash inside out; follow the garment label']
    ]
  }),
  createProduct({
    id: 53,
    name: 'Everyday Outerwear Jacket',
    category: 'Clothing',
    price: 4299,
    tone: 'green',
    image: outerwearImage,
    sku: 'VLT-APP-053',
    description: 'A versatile outerwear pick designed for easy layering across the seasons. Choose a size that leaves room for your usual base layers.',
    highlights: ['Layer-friendly everyday shape', 'Long sleeves and full front', 'Versatile wardrobe staple', 'Inclusive size selection'],
    options: { Size: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], Colour: ['Mixed neutral edit', 'Black'] },
    specifications: [
      ['Product type', 'Casual outerwear'],
      ['Style', 'Layering jacket'],
      ['Fit', 'Regular sample fit'],
      ['Sizes', 'XS–XXL, subject to sample availability'],
      ['Care', 'Follow the garment care label']
    ]
  }),
  createProduct({
    id: 54,
    name: 'Soft Crew-Neck Sweatshirt',
    category: 'Clothing',
    price: 2199,
    tone: 'blue',
    image: sweatshirtImage,
    sku: 'VLT-APP-054',
    description: 'A relaxed crew-neck sweatshirt for cool mornings, travel, and downtime. Its easy pullover shape layers comfortably over a T-shirt.',
    highlights: ['Classic crew-neck pullover', 'Long sleeves with ribbed-style trim', 'Relaxed everyday layer', 'Inclusive size selection'],
    options: { Size: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], Colour: ['White', 'Grey', 'Navy'] },
    specifications: [
      ['Product type', 'Crew-neck sweatshirt'],
      ['Material', 'Cotton-blend style (sample listing)'],
      ['Fit', 'Relaxed fit'],
      ['Sizes', 'XS–XXL, subject to sample availability'],
      ['Care', 'Machine wash cold; follow the garment label']
    ]
  }),
  createProduct({
    id: 55,
    name: 'Everyday Layering Capsule',
    category: 'Clothing',
    price: 6999,
    tone: 'orange',
    image: fashionEditImage,
    sku: 'VLT-APP-055',
    description: 'A coordinated sample edit of casual layering pieces for building a flexible everyday wardrobe. Review the listed contents and selected sizes before checkout.',
    highlights: ['Curated casual layering edit', 'Multiple garment styles shown', 'Useful for seasonal outfit planning', 'Contents are sample catalog data'],
    options: { Size: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], Colour: ['Mixed neutrals', 'Dark edit'] },
    specifications: [
      ['Product type', 'Clothing capsule bundle'],
      ['Included items', 'See the final sample configuration'],
      ['Sizes', 'XS–XXL, subject to sample availability'],
      ['Fit', 'Garment fit varies by included item'],
      ['Care', 'Follow the care label on each garment']
    ]
  }),
  createProduct({
    id: 56,
    name: 'Everyday Cookware Set',
    category: 'Home & Living',
    price: 4999,
    tone: 'green',
    image: kitchenImage,
    sku: 'VLT-HOM-056',
    description: 'A sample cookware collection for preparing everyday meals at home. Review the final item list and confirm compatibility with your cooktop before purchase.',
    highlights: ['Cookware-focused kitchen collection', 'Suitable for everyday meal preparation', 'Compatible cooktop depends on final pieces', 'Sample bundle contents listed before checkout'],
    specifications: [
      ['Product type', 'Cookware collection'],
      ['Included pieces', 'See the final sample configuration'],
      ['Cooktop compatibility', 'Confirm for each included item'],
      ['Care', 'Follow individual cookware instructions'],
      ['Important', 'Kitchen shown is an illustrative reference image']
    ]
  }),
  createProduct({
    id: 57,
    name: 'Kitchen Essentials Bundle',
    category: 'Home & Living',
    price: 3499,
    tone: 'orange',
    image: cookwareImage,
    sku: 'VLT-HOM-057',
    description: 'A practical kitchen starter bundle concept with cookware for routine home cooking. Check the sample bundle contents, materials, and care instructions before ordering.',
    highlights: ['Kitchen cookware starter collection', 'Designed for everyday home cooking', 'Bundle contents shown in listing details', 'Illustrative sample product image'],
    specifications: [
      ['Product type', 'Kitchen essentials bundle'],
      ['Included items', 'See the final sample configuration'],
      ['Material', 'Varies by included item'],
      ['Care', 'Follow product-specific instructions'],
      ['Important', 'Photograph is illustrative']
    ]
  }),
  createProduct({
    id: 58,
    name: 'Reusable Coffee Cup Set',
    category: 'Home & Living',
    price: 1599,
    tone: 'violet',
    image: coffeeImage,
    sku: 'VLT-HOM-058',
    description: 'A reusable cup set for coffee, tea, and other favourite hot or cold drinks. Confirm the cup material and dishwasher guidance for the selected sample configuration.',
    highlights: ['Reusable everyday drinkware', 'Suitable for hot or cold drinks', 'Set quantity listed in sample details', 'A useful home or office pick'],
    specifications: [
      ['Product type', 'Reusable drinkware set'],
      ['Set size', 'See the final sample configuration'],
      ['Material', 'Confirm before purchase'],
      ['Care', 'Follow the included care guidance'],
      ['Important', 'Coffee image is illustrative']
    ]
  }),
  createProduct({
    id: 59,
    name: 'Three-Seat Living Room Sofa',
    category: 'Home & Living',
    price: 34999,
    tone: 'blue',
    image: sofaImage,
    sku: 'VLT-HOM-059',
    description: 'A contemporary upholstered sofa designed to anchor a living room or lounge space. Check the full dimensions, fabric, delivery access, and assembly requirements before purchase.',
    highlights: ['Three-seat-style silhouette', 'Soft upholstered finish', 'Contemporary living-room design', 'Dimensions and delivery need confirmation'],
    specifications: [
      ['Product type', 'Living-room sofa'],
      ['Configuration', 'Three-seat style shown'],
      ['Upholstery', 'Confirm fabric in final listing'],
      ['Dimensions', 'See the final sample configuration'],
      ['Assembly', 'May require assembly']
    ]
  }),
  createProduct({
    id: 60,
    name: 'Living Room Accent Set',
    category: 'Home & Living',
    price: 12999,
    tone: 'green',
    image: livingRoomImage,
    sku: 'VLT-HOM-060',
    description: 'A coordinated living-room accent collection concept for giving a space a polished, welcoming feel. Verify which furnishings and décor pieces are included in the sample bundle.',
    highlights: ['Coordinated living-room look', 'Furniture and décor inspiration', 'Bundle contents listed before checkout', 'Room photograph is illustrative'],
    specifications: [
      ['Product type', 'Home décor bundle'],
      ['Included items', 'See the final sample configuration'],
      ['Room size', 'Measure your space before ordering'],
      ['Delivery', 'Large-item delivery details require confirmation'],
      ['Important', 'Photograph is illustrative; contents are sample data']
    ]
  }),
  createProduct({
    id: 61,
    name: 'Minimalist Adjustable Floor Lamp',
    category: 'Home & Living',
    price: 2799,
    tone: 'violet',
    image: lampImage,
    sku: 'VLT-HOM-061',
    description: 'A simple adjustable lamp for adding focused light to a reading corner, desk, or bedside. Check bulb type, electrical rating, and dimensions for the selected configuration.',
    highlights: ['Adjustable directional shade', 'Minimalist dark finish', 'For reading or ambient task lighting', 'Bulb and electrical details to confirm'],
    specifications: [
      ['Product type', 'Adjustable lamp'],
      ['Finish', 'Dark neutral sample finish'],
      ['Bulb type', 'Confirm the compatible bulb'],
      ['Power', 'Check the final electrical rating'],
      ['Important', 'Switch off before cleaning or changing the bulb']
    ]
  }),
  createProduct({
    id: 62,
    name: 'Indoor Gardening Starter Kit',
    category: 'Home & Living',
    price: 1899,
    tone: 'orange',
    image: gardenToolsImage,
    sku: 'VLT-HOM-062',
    description: 'A starter collection of small gardening tools for caring for houseplants and balcony pots. Check the final tool list and use suitable gloves when handling soil or sharp tools.',
    highlights: ['For indoor and balcony plant care', 'Small-tool starter collection', 'Useful for potting and pruning tasks', 'Contents are sample catalog data'],
    specifications: [
      ['Product type', 'Indoor gardening tool kit'],
      ['Included tools', 'See the final sample configuration'],
      ['Use', 'Houseplants and small container gardens'],
      ['Care', 'Clean and dry tools after use'],
      ['Safety', 'Keep sharp tools away from children']
    ]
  }),
  createProduct({
    id: 63,
    name: 'Nourishing Hair Mask',
    category: 'Personal Care',
    price: 899,
    tone: 'blue',
    image: hairMaskImage,
    sku: 'VLT-CARE-063',
    description: 'A rinse-out hair mask for adding an extra conditioning step to a personal-care routine. Review the ingredients and directions on the final product label, especially if you have sensitivities.',
    highlights: ['Rinse-out conditioning treatment', 'Suitable for a weekly care routine', 'Use according to label directions', 'Check ingredients before use'],
    specifications: [
      ['Product type', 'Hair conditioning mask'],
      ['Net quantity', 'See the final sample configuration'],
      ['Directions', 'Follow the product label'],
      ['Ingredients', 'Confirm on the final product packaging'],
      ['Caution', 'Discontinue use if irritation occurs']
    ]
  }),
  createProduct({
    id: 64,
    name: 'Everyday Body Lotion',
    category: 'Personal Care',
    price: 699,
    tone: 'violet',
    image: bodyLotionImage,
    sku: 'VLT-CARE-064',
    description: 'A daily body lotion for after-shower or on-the-go skin care. Check the ingredient list and follow the directions on the final package before use.',
    highlights: ['Easy-to-use lotion format', 'Fits into a daily care routine', 'Packaging size listed in sample details', 'Review ingredients before use'],
    specifications: [
      ['Product type', 'Body lotion'],
      ['Net quantity', 'See the final sample configuration'],
      ['Use', 'Apply according to package directions'],
      ['Ingredients', 'Confirm on the final product packaging'],
      ['Caution', 'For external use only; stop if irritation occurs']
    ]
  }),
  createProduct({
    id: 65,
    name: 'Daily Face Serum',
    category: 'Personal Care',
    price: 1099,
    tone: 'orange',
    image: faceSerumImage,
    sku: 'VLT-CARE-065',
    description: 'A lightweight serum-format addition to a basic skin-care routine. Use only as directed and review the ingredients and patch-test guidance on the final product label.',
    highlights: ['Lightweight serum format', 'Simple addition to a skin-care routine', 'Use according to label directions', 'Check ingredients and patch-test guidance'],
    specifications: [
      ['Product type', 'Face serum'],
      ['Net quantity', 'See the final sample configuration'],
      ['Directions', 'Follow the product label'],
      ['Ingredients', 'Confirm on the final product packaging'],
      ['Caution', 'For external use only; avoid contact with eyes']
    ]
  }),
  createProduct({
    id: 66,
    name: 'Daily Moisturizer Cream',
    category: 'Personal Care',
    price: 799,
    tone: 'green',
    image: faceCreamImage,
    sku: 'VLT-CARE-066',
    description: 'A face cream for a simple morning or evening skin-care routine. Review product directions and ingredient information before trying a new skin-care item.',
    highlights: ['Cream-based skin-care format', 'Designed for everyday routines', 'Apply according to package directions', 'Review ingredients before use'],
    specifications: [
      ['Product type', 'Face moisturizer'],
      ['Net quantity', 'See the final sample configuration'],
      ['Directions', 'Follow the product label'],
      ['Ingredients', 'Confirm on the final product packaging'],
      ['Caution', 'For external use only; stop if irritation occurs']
    ]
  }),
  createProduct({
    id: 67,
    name: 'Amber Body Oil',
    category: 'Personal Care',
    price: 1299,
    tone: 'orange',
    image: bodyOilImage,
    sku: 'VLT-CARE-067',
    description: 'A body-oil-format personal-care product for shoppers who prefer a richer application. Check the ingredients, usage instructions, and any fragrance details on the final package.',
    highlights: ['Oil-format body-care product', 'Use as directed on package', 'Review ingredients and fragrance details', 'Sample photo is illustrative'],
    specifications: [
      ['Product type', 'Body oil'],
      ['Net quantity', 'See the final sample configuration'],
      ['Ingredients', 'Confirm on the final product packaging'],
      ['Directions', 'Follow the product label'],
      ['Caution', 'For external use only; keep away from eyes']
    ]
  }),
  createProduct({
    id: 68,
    name: 'Everyday Skin-Care Gift Set',
    category: 'Personal Care',
    price: 1999,
    tone: 'blue',
    image: skincareSetImage,
    sku: 'VLT-CARE-068',
    description: 'A sample skin-care gift set with several routine-friendly product formats. Review the exact included items, ingredient lists, and directions before gifting or use.',
    highlights: ['Multi-item personal-care set', 'Suitable as a gift or routine starter', 'Contents listed in final sample details', 'Review ingredients before use'],
    specifications: [
      ['Product type', 'Skin-care set'],
      ['Included items', 'See the final sample configuration'],
      ['Ingredients', 'Confirm on each product package'],
      ['Directions', 'Follow the directions for each item'],
      ['Caution', 'For external use only; discontinue if irritation occurs']
    ]
  })
]

export const formatPrice = (price) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(price)
