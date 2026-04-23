import Menumenulist from "@/app/components/KFcMenulist.jsx"
import {menuItems} from "@/app/assets/data/menu-items"

export default function menu () {
    return (
      <>
        <div className="px-2 mb-8">
          <h1 className="my-4 text-2xl text-bold text-center">Our menu</h1>
          <Menumenulist menuItems={menuItems} />
        </div>
      </>
    );
    
}
