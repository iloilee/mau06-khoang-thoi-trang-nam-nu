import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/products';
import {
  addItemToCart,
  calculateCartTotals,
  filterAndSortProducts,
  formatVnd,
  getCartCount,
  recommendUnisexSize,
  removeCartItem,
  updateCartItemQty,
  validateCheckoutForm,
} from './storeLogic';

test('formatVnd formats Vietnamese currency cleanly', () => {
  assert.equal(formatVnd(1850000), '1.850.000₫');
  assert.equal(formatVnd(35000), '35.000₫');
  assert.equal(formatVnd(0), '0₫');
});

test('filterAndSortProducts filters by gender, search (diacritic-insensitive), and sort order', () => {
  const womens = filterAndSortProducts(PRODUCTS, {
    gender: 'nu',
    category: 'all',
    search: '',
    sort: 'featured',
    onlyWishlist: false,
    wishlistIds: [],
  });
  assert.equal(womens.length, 2);
  assert.ok(womens.every((p) => p.gender === 'nu'));

  const searched = filterAndSortProducts(PRODUCTS, {
    gender: 'all',
    category: 'all',
    search: 'ao len',
    sort: 'featured',
    onlyWishlist: false,
    wishlistIds: [],
  });
  assert.equal(searched.length, 1);
  assert.equal(searched[0].id, 'mens-ribbed-knit');

  const ascending = filterAndSortProducts(PRODUCTS, {
    gender: 'all',
    category: 'all',
    search: '',
    sort: 'price-asc',
    onlyWishlist: false,
    wishlistIds: [],
  });
  assert.ok(ascending[0].price <= ascending[ascending.length - 1].price);
});

test('cart operations add, merge identical variants, update quantity, and remove items', () => {
  const blazer = PRODUCTS[0];
  let cart = addItemToCart([], blazer, blazer.colors[0], 'L', 1);
  cart = addItemToCart(cart, blazer, blazer.colors[0], 'L', 1);
  cart = addItemToCart(cart, blazer, blazer.colors[0], 'M', 1);

  assert.equal(cart.length, 2);
  assert.equal(getCartCount(cart), 3);

  const lKey = cart[0].key;
  cart = updateCartItemQty(cart, lKey, -1);
  assert.equal(getCartCount(cart), 2);

  cart = removeCartItem(cart, lKey);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].size, 'M');
});

test('calculateCartTotals handles shipping threshold and promo codes accurately', () => {
  const knit = PRODUCTS.find((p) => p.id === 'mens-ribbed-knit')!;
  const cartBelowThreshold = addItemToCart([], knit, knit.colors[0], 'M', 1);

  const t1 = calculateCartTotals(cartBelowThreshold, '');
  assert.equal(t1.subtotal, 980000);
  assert.equal(t1.shipping, 35000);
  assert.equal(t1.total, 1015000);
  assert.equal(t1.remainingForFreeShipping, 520000);

  const tPromo = calculateCartTotals(cartBelowThreshold, 'khoang10');
  assert.equal(tPromo.appliedPromoCode, 'KHOANG10');
  assert.equal(tPromo.discount, 98000);
  assert.equal(tPromo.total, 980000 - 98000 + 35000);

  const tInvalid = calculateCartTotals(cartBelowThreshold, 'WRONG');
  assert.equal(tInvalid.discount, 0);
  assert.ok(tInvalid.promoError !== null);

  const cartFreeShip = addItemToCart([], knit, knit.colors[0], 'M', 2);
  const tFree = calculateCartTotals(cartFreeShip, '');
  assert.equal(tFree.shipping, 0);
  assert.equal(tFree.remainingForFreeShipping, 0);
});

test('recommendUnisexSize adapts to height, weight, and fit preference', () => {
  const regularSmall = recommendUnisexSize(158, 48, 'regular');
  assert.equal(regularSmall.size, 'S');

  const oversizedSmall = recommendUnisexSize(158, 48, 'oversized');
  assert.equal(oversizedSmall.size, 'M');

  const tallLarge = recommendUnisexSize(182, 82, 'regular');
  assert.equal(tallLarge.size, 'XL');
});

test('validateCheckoutForm catches empty fields and bad phone numbers', () => {
  const invalid = validateCheckoutForm({
    fullName: '',
    phone: '12345',
    address: 'abc',
    city: '',
    note: '',
    paymentMethod: 'cod',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.address);
  assert.ok(invalid.errors.city);

  const valid = validateCheckoutForm({
    fullName: 'Nguyễn Minh Anh',
    phone: '0901234567',
    address: '42 Lê Lợi, Phường Bến Nghé',
    city: 'TP. Hồ Chí Minh',
    note: 'Giao giờ hành chính',
    paymentMethod: 'cod',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
