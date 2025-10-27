import { Icons } from "@/components/custom/icons";

// nav items
export const navItems = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Menu",
    href: "/menu",
  },
  {
    label: "Outlets",
    href: "/outlets",
  },
  {
    label: "Blog",
    href: "/all-blogs",
  },
  {
    label: "Reviews",
    href: "/reviews",
  },
  {
    label: "Subscribe",
    href: "/subscribe",
  },
];
// feature products
export const customCategories = [
  { id: "2", name: "Article", slug: "article" },
  { id: "3", name: "Blog", slug: "blog" },
  { id: "4", name: "Cooking Tips", slug: "cookingtips" },
  { id: "5", name: "BreadMaking", slug: "breadmaking" },
  { id: "6", name: "Baker’sGuide", slug: "bakersguide" },
  { id: "7", name: "ArtisanBread", slug: "artisanbread" },
  { id: "8", name: "BakingSecrets", slug: "bakingsecrets" },
];

export const blogDetailsContent = `
<h4>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</h4>

<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>

<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>


<div class="se-component se-image-container __se__float-none flex flex-col md:flex-row md:justify-between items-start md:items-center gap-4">
  <figure class="flex-1 text-center">
    <img src="/images/blog-details/blog-details.svg" alt="Real Estate Construction Illustration" class="w-full h-auto" />
    <figcaption class="mt-2 text-sm text-gray-500">
      Illustration of Real Estate Construction
    </figcaption>
  </figure>

  <figure class="flex-1 text-center">
    <img src="/images/blog-details/blog-details2.svg" alt="Real Estate Construction Illustration" class="w-full h-auto" />
    <figcaption class="mt-2 text-sm text-gray-500">
      Another View of Real Estate Construction
    </figcaption>
  </figure>
</div>


<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>


<p>The future looks promising as technology continues to reshape the construction landscape. Builders are adopting smart city concepts, automated construction equipment, and energy-efficient designs. Investors are increasingly focusing on sustainable and resilient properties. Homeowners can expect modern, connected, and environmentally-conscious living spaces.</p>
<div class="se-component se-image-container __se__float-none flex flex-col md:flex-row md:justify-between items-center gap-4">
  <figure class="flex-1 text-cente">
    <img src="/images/blog-details/blog-details.svg" alt="Real Estate Construction Illustration" class="w-full h-auto" />
   <figcaption class="mt-2 text-sm text-gray-500">
     Estate Construction
   </figcaption>
  </figure>
</div>

<p>Stay tuned for more insights on real estate construction, emerging trends, and tips for investors and homeowners looking to navigate this dynamic industry.</p>
`;

// bakery data
export const productItems = [
  {
    title: "Artisan Breads",
    image: "/images/product-items/artisan-breads.svg",
  },
  {
    title: "Signature Cakes",
    image: "/images/product-items/signature-cakes.svg",
  },
  {
    title: "Delicious Pastries",
    image: "/images/product-items/delicious-pastries.svg",
  },
  {
    title: "Cookies & Muffins",
    image: "/images/product-items/cookies-muffins.svg",
  },
];

export const menuProductItems = [
  {
    title: "Rustic Artisan Bread",
    image: "/images/our-menu/artisan-breads.svg",
    price: 28,
    taglabel: "Popular",
    description:
      "Freshly baked artisan bread with a golden crust and soft, fluffy interior — perfect for every meal.",
    category: "bread",
  },
  {
    title: "Chocolate Signature Cake",
    image: "/images/our-menu/choclate-cake.svg",
    price: 20,
    taglabel: "",
    description:
      "Rich, moist chocolate sponge layered with creamy frosting — a signature delight for chocolate lovers.",
    category: "regular",
  },
  {
    title: "Vanilla Cream Pastry",
    image: "/images/our-menu/cup-venila-cake.svg",
    price: 30,
    taglabel: "",
    description:
      "Soft vanilla sponge pastry topped with light whipped cream and delicate vanilla essence.",
    category: "pastry",
  },
  {
    title: "Choco-Filled Muffin",
    image: "/images/our-menu/sandize-cake-chocolate.svg",
    price: 40,
    taglabel: "",
    description:
      "Moist chocolate muffin filled with smooth, melted chocolate — baked to perfection.",
    category: "customize",
  },
  {
    title: "Classic Cupcake",
    image: "/images/our-menu/cupcakee.svg",
    price: 40,
    taglabel: "",
    description:
      "A soft, buttery cupcake topped with creamy frosting and sprinkles for the perfect sweet treat.",
    category: "cupcakes",
  },
  {
    title: "Butter Crunch Biscuit",
    image: "/images/our-menu/biscate.svg",
    price: 40,
    taglabel: "",
    description:
      "Crispy butter biscuit with a rich flavor and delightful crunch that melts in your mouth.",
    category: "pastry",
  },
  // Add more products with categories
  {
    title: "Swiss Roll Delight",
    image: "/images/blogs-image/make-blog-pizza.svg",
    price: 35,
    taglabel: "",
    description:
      "Soft sponge cake rolled with sweet cream filling — a classic Swiss delicacy.",
    category: "swiss-roll",
  },
  {
    title: "Custom Birthday Cake",
    image: "/images/our-menu/sandize-cake-chocolate.svg",
    price: 50,
    taglabel: "New",
    description:
      "Personalized cake designed to your preferences — make every celebration special.",
    category: "customize",
  },
  {
    title: "Custom Birthday Cake",
    image: "/images/our-menu/cupcakee.svg",
    price: 50,
    taglabel: "Popular",
    description:
      "Personalized cake designed to your preferences — make every celebration special.",
    category: "customize",
  },
  {
    title: "Rustic Artisan Bread",
    image: "/images/our-menu/artisan-breads.svg",
    price: 28,
    taglabel: "Popular",
    description:
      "Freshly baked artisan bread with a golden crust and soft, fluffy interior — perfect for every meal.",
    category: "bread",
  },
  {
    title: "Chocolate Signature Cake",
    image: "/images/our-menu/choclate-cake.svg",
    price: 20,
    taglabel: "",
    description:
      "Rich, moist chocolate sponge layered with creamy frosting — a signature delight for chocolate lovers.",
    category: "regular",
  },
  {
    title: "Vanilla Cream Pastry",
    image: "/images/our-menu/cup-venila-cake.svg",
    price: 30,
    taglabel: "",
    description:
      "Soft vanilla sponge pastry topped with light whipped cream and delicate vanilla essence.",
    category: "pastry",
  },
  {
    title: "Choco-Filled Muffin",
    image: "/images/our-menu/sandize-cake-chocolate.svg",
    price: 40,
    taglabel: "",
    description:
      "Moist chocolate muffin filled with smooth, melted chocolate — baked to perfection.",
    category: "customize",
  },
  {
    title: "Classic Cupcake",
    image: "/images/our-menu/cupcakee.svg",
    price: 40,
    taglabel: "",
    description:
      "A soft, buttery cupcake topped with creamy frosting and sprinkles for the perfect sweet treat.",
    category: "cupcakes",
  },
];

export const sharedWithContent = [
  {
    title: "Baked Fresh Daily",
    description:
      "We start early every morning so you can enjoy soft, warm, and aromatic treats straight from the oven.",
    icon: Icons.bakedFresh,
  },
  {
    title: "Finest Natural Ingredients",
    description:
      "Only the best — pure butter, farm-fresh eggs, and high-quality flour for genuine homemade flavor.",
    icon: Icons.bakedFresh,
  },
  {
    title: "Crafted With Care",
    description:
      "Each loaf and pastry is shaped by skilled hands, ensuring love and precision in every detail.",
    icon: Icons.bakedFresh,
  },
  {
    title: "Warm & Welcoming Service",
    description:
      "From a friendly smile to personalized orders, we make sure every visit feels like coming home.",
    icon: Icons.bakedFresh,
  },
];

export const stats = [
  { count: "100+", label: "satisfied clients" },
  { count: "30+", label: "Menu Items" },
];

export const blogSampleData = [
  {
    title: "Perfect Your Loaf: 5 Secrets to Fluffy Bread",
    date: "10 jun, 2025",
    tips: "Tips",
    image: "/images/blogs-image/blog-make-bread.svg",
    description:
      "Learn simple tricks to bake soft, airy bread with a golden crust every time.",
    slug: "perfect-your-loaf-5-secrets-to-fluffy-bread",
  },
  {
    title: "Cake Baking 101: Avoid These Common Mistakes",
    date: "13 sep, 2025",
    tips: "Recipe",
    image: "/images/blogs-image/make-blog-pizza.svg",
    description:
      "Keep your cakes moist, fluffy, and perfectly risen with these easy tips.",
    slug: "cake-baking-101-avoid-these-common-mistakes",
  },
  {
    title: "Classic Vanilla Butter Cake — Soft, Moist & Perfect Every Time",
    date: "13 sep, 2025",
    tips: "Recipe",
    image: "/images/blogs-image/blog-cakes-recipe.svg",
    description:
      "Soft, buttery, and full of vanilla flavor — the perfect classic cake to bake anytime!",
    slug: "classic-vanilla-butter-cake-soft-moist-perfect-every-time",
  },
  {
    title: "Perfect Your Loaf: 5 Secrets to Fluffy Bread",
    date: "10 jun, 2025",
    tips: "Tips",
    image: "/images/blogs-image/blog-make-bread.svg",
    description:
      "Learn simple tricks to bake soft, airy bread with a golden crust every time.",
    slug: "perfect-your-loaf-5-secrets-to-fluffy-bread-2",
  },
  {
    title: "Cake Baking 101: Avoid These Common Mistakes",
    date: "13 sep, 2025",
    tips: "Recipe",
    image: "/images/blogs-image/make-blog-pizza.svg",
    description:
      "Keep your cakes moist, fluffy, and perfectly risen with these easy tips.",
    slug: "cake-baking-101-avoid-these-common-mistakes-2",
  },
  {
    title: "Classic Vanilla Butter Cake — Soft, Moist & Perfect Every Time",
    date: "13 sep, 2025",
    tips: "Recipe",
    image: "/images/blogs-image/blog-cakes-recipe.svg",
    description:
      "Soft, buttery, and full of vanilla flavor — the perfect classic cake to bake anytime!",
    slug: "classic-vanilla-butter-cake-soft-moist-perfect-every-time-2",
  },
  {
    title: "Perfect Your Loaf: 5 Secrets to Fluffy Bread",
    date: "10 jun, 2025",
    tips: "Tips",
    image: "/images/blogs-image/blog-make-bread.svg",
    description:
      "Learn simple tricks to bake soft, airy bread with a golden crust every time.",
    slug: "perfect-your-loaf-5-secrets-to-fluffy-bread-3",
  },
  {
    title: "Cake Baking 101: Avoid These Common Mistakes",
    date: "13 sep, 2025",
    tips: "Recipe",
    image: "/images/blogs-image/make-blog-pizza.svg",
    description:
      "Keep your cakes moist, fluffy, and perfectly risen with these easy tips.",
    slug: "cake-baking-101-avoid-these-common-mistakes-3",
  },
  {
    title: "Classic Vanilla Butter Cake — Soft, Moist & Perfect Every Time",
    date: "13 sep, 2025",
    tips: "Recipe",
    image: "/images/blogs-image/blog-cakes-recipe.svg",
    description:
      "Soft, buttery, and full of vanilla flavor — the perfect classic cake to bake anytime!",
    slug: "classic-vanilla-butter-cake-soft-moist-perfect-every-time-3",
  },
];

export const heroSlides = [
  {
    title: "Freshly Baked Happiness, Every Day",
    description:
      "Indulge in the aroma of warm bread, creamy pastries, and handcrafted cakes — made with love and the finest ingredients.",
    image: "/images/hero-image/hero-chocolate-cake.svg",
    svgImage: "/images/hero-image/hero-svg-1.svg",
  },
  {
    title: "Celebrate Sweet Moments With Us",
    description:
      "Make every occasion unforgettable with our signature cakes and handcrafted desserts.",
    image: "/images/hero-image/hero-cups-cake.svg",
    svgImage: "/images/hero-image/hero-svg-2.svg",
  },
  {
    title: "Where Every Bite Feels Like Home",
    description:
      "From fluffy pastries to warm cookies — taste comfort, made from our oven to your heart.",
    image: "/images/hero-image/hero-basket-bread.svg",
    svgImage: "/images/hero-image/hero-svg-3.svg",
  },
  {
    title: "Pair Your Coffee With Something Special",
    description:
      "Enjoy freshly baked croissants, muffins, and treats — the perfect match for your favorite brew.",
    image: "/images/hero-image/hero-role-bread.svg",
    svgImage: "/images/hero-image/hero-svg-4.svg",
  },
];

export const testimonials = [
  {
    id: 1,
    title: "The best bread in town!",
    review:
      "Every loaf tastes like it just came out of a home kitchen. The sourdough is my absolute favorite — crispy crust and soft inside!",
    name: "Raisa T.",
    role: "Satisfied Customer",
    avatar: "/images/customer-review/roiso-t.svg",
    image: "/images/customer-review/slice-cakes.svg",
    rating: 5,
  },
  {
    id: 2,
    title: "Warm service & heavenly pastries",
    review:
      "The staff is so friendly and welcoming! I always leave with a smile (and an extra croissant!).",
    name: "Farhan A.",
    role: "Happy Customer",
    avatar: "/images/customer-review/farhan.svg",
    image: "/images/customer-review/review-orange-cakes.svg",
    rating: 5,
  },
  {
    id: 3,
    title: "Perfect for every occasion",
    review:
      "Ordered a birthday cake — it looked amazing and tasted even better. Moist, fresh, and perfectly sweet!",
    name: "Nusrat H.",
    role: "Regular Customer",
    avatar: "/images/customer-review/nusrat.svg",
    image: "/images/customer-review/lemon-cake-sliced-lemon.svg",
    rating: 5,
  },
];

export const categories = [
  {
    id: "cake",
    label: "Cake",
    icon: Icons.cake,
    children: [
      { id: "swiss-roll", label: "Swiss roll Cake" },
      { id: "regular", label: "Regular" },
      { id: "customize", label: "Customize" },
    ],
  },
  {
    id: "cupcakes",
    label: "Cupcakes",
    icon: Icons.cupsCake,
  },
  {
    id: "pastry",
    label: "Pastry",
    icon: Icons.pastry,
  },
  {
    id: "bread",
    label: "Bread",
    icon: Icons.bread,
    children: [
      { id: "swiss-bread", label: "Bread roll" },
      { id: "regulabread", label: "Regular Bread" },
    ],
  },
];

export const outlets = [
  {
    id: 1,
    name: "Downtown Delight Bakery",
    address: "123 Main Street, Dhaka",
    phone: "+880 1234 567890",
    hours: "Mon-Sun: 7:00 AM – 9:00 PM",
    image: "/images/out-let/out-let-group-cupcakes.svg",
    hoverColor: "#8B2B2B",
  },
  {
    id: 2,
    name: "Riverside Treats",
    address: "45 River Road, Gulshan, Dhaka",
    phone: "+880 1234 567890",
    hours: "Mon-Sun: 7:00 AM – 9:00 PM",
    image: "/images/out-let/out-let-chocolate-cookies.svg",
    hoverColor: "#8B2B2B",
  },
  {
    id: 3,
    name: "Greenfield Bakery Corner",
    address: "78 Greenfield Avenue, Banani, Dhaka",
    phone: "+880 1234 567890",
    hours: "Mon-Sun: 7:00 AM – 9:00 PM",
    image: "/images/out-let/out-let-sandize-cakes.svg",
    hoverColor: "#8B2B2B",
  },
  {
    id: 4,
    name: "City Square Sweet Spot",
    address: "56 City Square, Dhanmondi, Dhaka",
    phone: "+880 1234 567890",
    hours: "Mon-Sun: 7:00 AM – 9:00 PM",
    image: "/images/out-let/out-letchocolate-cake-with-cranberries.svg",
    hoverColor: "#0f0101",
  },
  {
    id: 5,
    name: "City Square Sweet Spot",
    address: "56 City Square, Dhanmondi, Dhaka",
    phone: "+880 1234 567890",
    hours: "Mon-Sun: 7:00 AM – 9:00 PM",
    image: "/images/out-let/out-let-creame-roll.svg",
    hoverColor: "#0f0101",
  },
  {
    id: 6,
    name: "Riverside Treats",
    address: "56 City Square, Dhanmondi, Dhaka",
    phone: "+880 1234 567890",
    hours: "Mon-Sun: 7:00 AM – 9:00 PM",
    image: "/images/out-let/out-let-pizia-cake.svg",
    hoverColor: "#0f0101",
  },
];
