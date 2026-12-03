import { CategoryCard } from "../components/product/CategoryCard";
import { listCategories, listProducts } from "../services/catalog";

function CategoriesPage() {
  const categories = listCategories();
  const total = listProducts().length;

  return (
    <div className="container">
      <div className="page-intro">
        <p className="section__eyebrow">Explorá por categoría</p>
        <h1>Todo el catálogo, ordenado</h1>
        <p>
          {categories.length} categorías y {total} productos digitales listos para descubrir.
        </p>
      </div>
      <section className="section section--tight">
        <div className="grid-categories">
          {categories.map((category) => (
            <CategoryCard category={category} key={category.slug} />
          ))}
        </div>
      </section>
    </div>
  );
}

export { CategoriesPage };
