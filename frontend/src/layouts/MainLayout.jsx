import { Outlet } from 'react-router-dom';
import EshopperHeader from '../components/project/header/EshopperHeader';
import EshopperFooter from '../components/project/footer/EshopperFooter';

const MainLayout = () => {
  return (
    <>
      <EshopperHeader />
      <main>
        <Outlet />
      </main>
      <EshopperFooter />
    </>
  );
};

export default MainLayout;
