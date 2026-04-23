import KfcCard from "@/app/components/KFcCard.jsx";

export default function KfcList({ menuItems }) {
  return (
    <div className="my-4 grid grid-cols-2 gap-x-14 gap-y-8 md:grid-cols-3 md:gap-x-5 md:gap-y-7 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-8">
      {menuItems.map((menuItem, index) => (
        <KfcCard
          key={menuItem.id}
          menuItem={menuItem}
          priority={index < 4} // Optional: if using next/image for top images
        />
      ))}
    </div>
  );
}