import TopDeals from "@/app/components/TopDeals.jsx"
import { menuItems } from "@/app/assets/data/menu-items.js"
export default function Mainbanner() {
    return (
        <TopDeals items={menuItems } />

    );
}