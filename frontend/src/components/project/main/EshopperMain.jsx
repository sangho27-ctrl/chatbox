import { useProducts } from '../../../hooks/useProducts';
import { useCategories } from '../../../hooks/useCategories';
import { Link } from 'react-router-dom';
import { useCartStore } from '../../../store/cart.store';

function EshopperMain() {
  const { data: productsData, isLoading: isLoadingProducts } = useProducts({ per_page: 6 });
  const { data: categoriesData, isLoading: isLoadingCategories } = useCategories();
  const addToCart = useCartStore((state) => state.addToCart);

  const products = productsData?.data || [];
  const categories = categoriesData?.data || [];

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    addToCart(product);
    alert(`${product.name} added to cart!`);
  };

  return (
    <section>
      <div className="container">
        <div className="row">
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
                          <Link to={`/shop?category_id=${category.id}`}>{category.name}</Link>
                        </h4>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <div className="shipping text-center">
                <img src="/eshopper/images/home/shipping.jpg" alt="shipping" />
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
                          <img src={product.thumbnail || `/eshopper/images/home/product${(product.id % 6) + 1}.jpg`} alt={product.name} />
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
                      <div className="choose">
                        <ul className="nav nav-pills nav-justified">
                          <li><a href="#"><i className="fa fa-plus-square" />Add to wishlist</a></li>
                          <li><a href="#"><i className="fa fa-plus-square" />Add to compare</a></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="recommended_items">
              <h2 className="title text-center">recommended items</h2>
              <div id="recommended-item-carousel" className="carousel slide" data-ride="carousel">
                <div className="carousel-inner">
                  <div className="item active">
                    {products.slice(0, 3).map((product) => (
                      <div className="col-sm-4" key={`rec-${product.id}`}>
                        <div className="product-image-wrapper">
                          <div className="single-products">
                            <div className="productinfo text-center">
                              <img src={product.thumbnail || `/eshopper/images/home/recommend1.jpg`} alt={product.name} />
                              <h2>${product.price}</h2>
                              <p>{product.name}</p>
                              <a href="#" className="btn btn-default add-to-cart" onClick={(e) => handleAddToCart(e, product)}>
                                <i className="fa fa-shopping-cart" />Add to cart
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <a className="left recommended-item-control" href="#recommended-item-carousel" data-slide="prev">
                  <i className="fa fa-angle-left" />
                </a>
                <a className="right recommended-item-control" href="#recommended-item-carousel" data-slide="next">
                  <i className="fa fa-angle-right" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default EshopperMain;
