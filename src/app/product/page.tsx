import ProductSlider from "@/components/productPage/ProductSlider";
import { ProductPageData } from "@/Data/productpage";

export default function ProductsPage() {
  return (
    <>
      {/* Product Slider - Full screen sections */}
      <ProductSlider products={ProductPageData} />


    </>
  );
}
