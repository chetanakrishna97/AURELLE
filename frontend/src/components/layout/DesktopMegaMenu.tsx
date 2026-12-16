import { Link, useLocation } from 'react-router-dom';
import { Zap } from 'lucide-react';

interface DesktopMegaMenuProps {
  isImageHeavy: boolean;
  isScrolled: boolean;
}

export default function DesktopMegaMenu({ isImageHeavy, isScrolled }: DesktopMegaMenuProps) {
  const location = useLocation();

  const linkColor = (isImageHeavy && !isScrolled)
    ? 'text-ivory hover:text-champagne'
    : 'text-ink-black hover:text-dusty-rose';

  // Mega menu content config (kept for active link logic if needed, or we can just simplify it)
  const menus = {
    clothing: {
      title: 'Clothing',
      path: '/shop?department=clothing',
      links: [
        { name: 'Shop All Clothing', path: '/shop' },
        { name: 'T-Shirts', path: '/shop?category=t-shirts' },
        { name: 'Shirts', path: '/shop?category=shirts' },
        { name: 'Jeans', path: '/shop?category=jeans' },
        { name: 'Hoodies', path: '/shop?category=hoodies' },
        { name: 'Jackets', path: '/shop?category=jackets' },
        { name: 'Dresses', path: '/shop?category=dresses' },
        { name: 'Ethnic Wear', path: '/shop?category=ethnic-wear' },
        { name: 'Sweaters', path: '/shop?category=sweaters' },
        { name: 'Activewear', path: '/shop?category=activewear' },
        { name: 'Loungewear', path: '/shop?category=loungewear' },
      ]
    },
    workwear: {
      title: 'Workwear',
      path: '/shop?department=workwear',
      links: [
        { name: 'Shop All Workwear', path: '/shop' },
        { name: 'Formal Shirts', path: '/shop?category=formal-shirts' },
        { name: 'Formal Trousers', path: '/shop?category=formal-trousers' },
        { name: 'Blazers', path: '/shop?category=blazers' },
        { name: 'Office Dresses', path: '/shop?category=office-dresses' },
        { name: 'Skirts', path: '/shop?category=skirts' },
        { name: 'Business Suits', path: '/shop?category=business-suits' },
        { name: 'Shoes', path: '/shop?category=shoes' },
        { name: 'Briefcases', path: '/shop?category=briefcases' },
        { name: 'Belts', path: '/shop?category=belts' },
        { name: 'Ties', path: '/shop?category=ties' },
      ]
    },
    collections: {
      title: 'Collections',
      path: '/collections',
      links: [
        { name: 'Shop All Collections', path: '/collections' },
        { name: 'Summer Collection', path: '/collections?category=summer-collection' },
        { name: 'Winter Collection', path: '/collections?category=winter-collection' },
        { name: 'Party Wear', path: '/collections?category=party-wear' },
        { name: 'Casual Collection', path: '/collections?category=casual-collection' },
        { name: 'Wedding Collection', path: '/collections?category=wedding-collection' },
        { name: 'Premium Collection', path: '/collections?category=premium-collection' },
        { name: 'Essentials', path: '/collections?category=essentials' },
      ]
    },
    sale: {
      title: 'Sale',
      path: '/sale',
      links: [
        { name: 'Shop All Sale', path: '/sale' },
        { name: 'Up to 30% Off', path: '/sale?category=up-to-30-off' },
        { name: 'Up to 50% Off', path: '/sale?category=up-to-50-off' },
        { name: 'Up to 70% Off', path: '/sale?category=up-to-70-off' },
        { name: 'Buy 1 Get 1', path: '/sale?category=buy-1-get-1' },
        { name: 'Clearance', path: '/sale?category=clearance' },
        { name: 'Last Chance', path: '/sale?category=last-chance' },
        { name: 'Under ₹999', path: '/sale?category=under-999' },
      ]
    }
  };

  const getLinkClass = (path: string, menuKey?: keyof typeof menus) => {
    let isActive = false;

    if (path === '/') {
      isActive = location.pathname === '/';
    } else if (menuKey) {
      if (location.pathname === path.split('?')[0]) { // Check pathname matches the base route
        const currentCategory = new URLSearchParams(location.search).get('category');
        const currentDepartment = new URLSearchParams(location.search).get('department');

        if (currentDepartment) {
          if (menuKey === currentDepartment) isActive = true;
        } else if (currentCategory) {
          isActive = menus[menuKey].links.some(link => link.path.includes(`category=${currentCategory}`));
        } else if (menuKey === 'collections' || menuKey === 'sale') {
          isActive = true; // collections and sale match exactly as they don't have department filters
        } else if (!location.search && menuKey === 'clothing') {
          isActive = true; // Default /shop without params highlights Clothing
        }
      }
    } else {
      isActive = location.pathname.startsWith(path);
    }

    const baseClass = "text-sm font-medium transition-colors duration-300";
    if (isActive) {
      return `${baseClass} text-dusty-rose border-b border-dusty-rose pb-1`;
    }

    return `${baseClass} ${linkColor}`;
  };

  return (
    <nav className="hidden md:flex items-center space-x-8 h-full">
      <div className="h-full flex items-center">
        <Link to="/" className={getLinkClass('/')}>
          Home
        </Link>
      </div>

      <div className="h-full flex items-center">
        <Link to="/new-in" className={getLinkClass('/new-in')}>
          New In
        </Link>
      </div>

      <div className="h-full flex items-center">
        <Link to={menus.clothing.path} className={`flex items-center space-x-1 ${getLinkClass('/shop', 'clothing')}`}>
          <span>Clothing</span>
        </Link>
      </div>

      <div className="h-full flex items-center">
        <Link to={menus.workwear.path} className={`flex items-center space-x-1 ${getLinkClass('/shop', 'workwear')}`}>
          <span>Workwear</span>
        </Link>
      </div>

      <div className="h-full flex items-center">
        <Link to={menus.collections.path} className={`flex items-center space-x-1 ${getLinkClass('/collections', 'collections')}`}>
          <span>Collections</span>
        </Link>
      </div>

      <div className="h-full flex items-center">
        <Link to={menus.sale.path} className={`flex items-center space-x-1 ${getLinkClass('/sale', 'sale')}`}>
          <Zap size={14} className="fill-current" />
          <span>Sale</span>
        </Link>
      </div>
    </nav>
  );
}
