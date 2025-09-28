import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navigation from './Navigation';
import { useAppStore } from '@/store/useAppStore';

interface LayoutProps {
  children?: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { sidebarOpen } = useAppStore();

  return (
    <div className="min-h-screen bg-background flex">
      <Navigation />
      
      <main 
        className={`
          flex-1 transition-all duration-300 ease-in-out
          lg:ml-0 w-full overflow-x-hidden
          ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-0'}
          pt-16 lg:pt-0
        `}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="h-full w-full min-h-screen"
        >
          {children || <Outlet />}
        </motion.div>
      </main>
    </div>
  );
};

export default Layout;