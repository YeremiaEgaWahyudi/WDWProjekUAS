import SidebarMenu from "../component/SidebarMenu";
import pens from '../assets/images/Politeknik Elektronika Negeri Surabaya.png';

export default function AppLayout({ children }) {
  return (
    <>
    <div className="d-flex">
      <SidebarMenu />
      <img
        src={pens} 
        className="pens_logo"
      />
      <main className="page-wrapper">
        {children}
      </main>
    </div>
    </>
  );
}
