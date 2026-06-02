import { useSearchParams, Link } from 'react-router-dom';
import { useProducts } from '../../../hooks/useProducts';
import { useCategories } from '../../../hooks/useCategories';
import { useCartStore } from '../../../store/cart.store';

function ShopPage() {
  const [searchParams] = useSearchParams();
  const categoryId = searchParams.get('category_id');
  const page = searchParams.get('page') || 1;
  const addToCart = useCartStore((state) => state.addToCart);

  const { data: productsData, isLoading: isLoadingProducts } = useProducts({ 
    category_id: categoryId,
    page: page,
    per_page: 9
  });

  const { data: categoriesData, isLoading: isLoadingCategories } = useCategories();

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    addToCart(product);
    alert(`${product.name} added to cart!`);
  };

  const products = productsData?.data || [];
  const categories = categoriesData?.data || [];
  const meta = productsData?.meta || {};

  return (
    <section>
      <div className="container">
        <div className="row">
          {/* ... sidebar ... */}
          <div className="col-sm-3">
            <div className="left-sidebar">
              <h2>Category</h2>
              <div className="panel-group category-products" id="accordian">
                {isLoadingCategories ? (
                  <p>Loading categories...</p>
                ) : (
                  categories.map((category) => (
                    <div className="panel panel-default" key={category.id}>
                      <div className="panel-heading">
                        <h4 className="panel-title">
                          <Link 
                            to={`/shop?category_id=${category.id}`}
                            className={categoryId === String(category.id) ? 'active' : ''}
                          >
                            {category.name}
                          </Link>
                        </h4>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="brands_products">
                <h2>Brands</h2>
                <div className="brands-name">
                  <ul className="nav nav-pills nav-stacked">
                    <li><a href="#"><span className="pull-right">(50)</span>Acne</a></li>
                    <li><a href="#"><span className="pull-right">(32)</span>Ronhill</a></li>
                    <li><a href="#"><span className="pull-right">(9)</span>Boudestijn</a></li>
                  </ul>
                </div>
              </div>

              <div className="price-range">
                <h2>Price Range</h2>
                <div className="well text-center">
                  <input type="text" className="span2" defaultValue="" data-slider-min="0" data-slider-max="600" data-slider-step="5" data-slider-value="[250,450]" id="sl2" />
                  <br />
                  <b className="pull-left">$ 0</b>
                  <b className="pull-right">$ 600</b>
                </div>
              </div>

              <div className="shipping text-center">
                <img src="/eshopper/images/shop/advertisement.jpg" alt="advertisement" />
              </div>
            </div>
          </div>

          <div className="col-sm-9 padding-right">
            <div className="features_items">
              <h2 className="title text-center">Features Items</h2>

              {isLoadingProducts ? (
                <p>Loading products...</p>
              ) : (
                products.map((product) => (
                  <div className="col-sm-4" key={product.id}>
                    <div className="product-image-wrapper">
                      <div className="single-products">
                        <div className="productinfo text-center">
                          <img src={product.thumbnail || `/eshopper/images/shop/product${(product.id % 6) + 7}.jpg`} alt={product.name} />
                          <h2>${product.price}</h2>
                          <p>{product.name}</p>
                          <a href="#" className="btn btn-default add-to-cart" onClick={(e) => handleAddToCart(e, product)}>
                            <i className="fa fa-shopping-cart" />Add to cart
                          </a>
                        </div>
                        <div className="product-overlay">
                          <div className="overlay-content">
                            <h2>${product.price}</h2>
                            <p>{product.name}</p>
                            <a href="#" className="btn btn-default add-to-cart" onClick={(e) => handleAddToCart(e, product)}>
                              <i className="fa fa-shopping-cart" />Add to cart
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            {/* ... pagination ... */}
            {meta.last_page > 1 && (
              <div className="pagination-area">
                <ul className="pagination">
                  {[...Array(meta.last_page)].map((_, i) => (
                    <li key={i + 1}>
                      <Link 
                        to={`/shop?page=${i + 1}${categoryId ? `&category_id=${categoryId}` : ''}`}
                        className={meta.current_page === i + 1 ? 'active' : ''}
                      >
                        {i + 1}
                      </Link>
                    </li>
                  ))}
                  {meta.current_page < meta.last_page && (
                    <li>
                      <Link to={`/shop?page=${meta.current_page + 1}${categoryId ? `&category_id=${categoryId}` : ''}`}>
                        <i className="fa fa-angle-double-right" />
                      </Link>
                    </li>
                  )}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ShopPage;
