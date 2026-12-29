import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import Container from "@/components/common/Container/Container";
import ZoomImage from "@/utils/zoom-image/ZoomImage";
import ProductPurchase from "@/components/cart/ProductPurchase";

import { getProductById, currency } from "@/lib/data/products";

import { getCategoryById } from "@/lib/data/categories";
import { productImagePath } from "@/utils/path";

import styles from "./ProductDetails.module.scss";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

const SITE_URL = "https://pooshatak.ir";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("fa-IR").format(price);

const getDiscountAmount = (
  price: number,
  discount: {
    type: "percentage" | "fixed";
    value: number;
  } | null,
) => {
  if (!discount || discount.value <= 0) return 0;

  if (discount.type === "percentage") {
    return Math.round((price * discount.value) / 100);
  }

  return Math.min(discount.value, price);
};

const audienceLabels: Record<string, string> = {
  women: "زنانه",
  men: "مردانه",
  kids: "بچگانه",
  boys: "پسرانه",
  girls: "دخترانه",
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return {
      title: "محصول پیدا نشد | پوشاتک",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const description =
    product.description?.trim() ||
    `مشاهده مشخصات، تصاویر و قیمت ${product.title} در فروشگاه اینترنتی پوشاتک.`;

  const pageUrl = `${SITE_URL}/products/${product.id}`;

  const images = product.images?.length
    ? [productImagePath(product.images[0])]
    : [];

  return {
    title: `${product.title} | خرید آنلاین از پوشاتک`,
    description: description.slice(0, 160),
    keywords: [
      product.title,
      "خرید آنلاین",
      "قیمت محصول",
      "فروشگاه پوشاک",
      "پوشاتک",
      ...(product.tags ?? []),
    ],
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: `${product.title} | پوشاتک`,
      description: description.slice(0, 200),
      url: pageUrl,
      siteName: "پوشاتک",
      locale: "fa_IR",
      type: "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.title} | پوشاتک`,
      description: description.slice(0, 200),
      images,
    },
  };
}

export default async function ProductDetailsPage({ params }: PageProps) {
  const { id } = await params;

  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const category = product.categoryId
    ? getCategoryById(product.categoryId)
    : undefined;

  const discountAmount = getDiscountAmount(product.price, product.discount);

  const finalPrice = product.price - discountAmount;

  const discountPercentage =
    product.discount?.type === "percentage"
      ? product.discount.value
      : product.price > 0
        ? Math.round((discountAmount / product.price) * 100)
        : 0;

  const audience = product.audienceId
    ? (audienceLabels[product.audienceId] ?? product.audienceId)
    : null;

  const dimensions = product.attributes.dimensions;

  const dimensionsText = dimensions
    ? `${dimensions.values.join(" × ")} ${dimensions.unit}`
    : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description || undefined,
    image: product.images.map((image) => productImagePath(image)),
    sku: product.id,
    category: category?.title,
    color: product.colors.length ? product.colors : undefined,
    size: product.size.options.length ? product.size.options : undefined,
  };

  const safeJsonLd = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

  return (
    <main className={styles["product-details"]}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd,
        }}
      />

      <Container>
        <nav
          className={styles["product-details__breadcrumb"]}
          aria-label="مسیر صفحه"
        >
          <Link href="/">خانه</Link>

          <span aria-hidden="true">/</span>

          <Link href="/category">دسته‌بندی محصولات</Link>

          <span aria-hidden="true">/</span>

          {category && (
            <>
              <span>{category.title}</span>
              <span aria-hidden="true">/</span>
            </>
          )}

          <span aria-current="page">{product.title}</span>
        </nav>

        <div className={styles["product-details__layout"]}>
          {/* گالری تصاویر */}
          <section
            className={styles["product-details__gallery"]}
            aria-label="تصاویر محصول"
          >
            {product.images.length > 0 ? (
              <ZoomImage images={product.images} alt={product.title} />
            ) : (
              <div className={styles["product-details__no-image"]}>
                تصویری برای این محصول ثبت نشده است.
              </div>
            )}
          </section>

          {/* اطلاعات اصلی محصول */}
          <section className={styles["product-details__info"]}>
            <div className={styles["product-details__top"]}>
              {category && (
                <span className={styles["product-details__category"]}>
                  {category.title}
                </span>
              )}

              {audience && (
                <span className={styles["product-details__audience"]}>
                  مناسب {audience}
                </span>
              )}
            </div>

            <h1 className={styles["product-details__title"]}>
              {product.title}
            </h1>

            <p className={styles["product-details__code"]}>
              کد محصول: {product.id}
            </p>

            {/* قیمت */}
            <div className={styles["product-details__price-box"]}>
              {discountAmount > 0 && (
                <div className={styles["product-details__discount"]}>
                  <span className={styles["product-details__discount-badge"]}>
                    {formatPrice(discountPercentage)}٪ تخفیف
                  </span>

                  <del className={styles["product-details__old-price"]}>
                    {formatPrice(product.price)} {currency}
                  </del>
                </div>
              )}

              <div className={styles["product-details__price"]}>
                <strong>{formatPrice(finalPrice)}</strong>

                <span>{currency}</span>
              </div>
            </div>

            <ProductPurchase
              product={{
                id: product.id,
                title: product.title,
                price: finalPrice,
                currency,
                image: product.images[0]
                  ? productImagePath(product.images[0])
                  : null,
              }}
            />

            {/* رنگ‌ها */}
            {product.colors.length > 0 && (
              <div className={styles["product-details__option"]}>
                <h2 className={styles["product-details__option-title"]}>
                  رنگ‌های محصول
                </h2>

                <div className={styles["product-details__colors"]}>
                  {product.colors.map((color, index) => (
                    <span
                      key={`${color}-${index}`}
                      className={styles["product-details__color"]}
                    >
                      {color}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* سایزبندی */}
            {product.size.type !== "not_applicable" && (
              <div className={styles["product-details__option"]}>
                <h2 className={styles["product-details__option-title"]}>
                  سایزبندی
                </h2>

                {product.size.options.length > 0 && (
                  <div className={styles["product-details__sizes"]}>
                    {product.size.options.map((size, index) => (
                      <span
                        key={`${size}-${index}`}
                        className={styles["product-details__size"]}
                      >
                        {size}
                      </span>
                    ))}
                  </div>
                )}

                {product.size.sourceValue && (
                  <p className={styles["product-details__note"]}>
                    سایز ثبت‌شده: {product.size.sourceValue}
                  </p>
                )}

                {product.size.note && (
                  <p className={styles["product-details__note"]}>
                    {product.size.note}
                  </p>
                )}

                {product.size.type === "one_size" && (
                  <p className={styles["product-details__note"]}>
                    این محصول دارای سایز واحد است.
                  </p>
                )}
              </div>
            )}

            {/* خلاصه مشخصات */}
            <div className={styles["product-details__summary"]}>
              <h2 className={styles["product-details__summary-title"]}>
                مشخصات محصول
              </h2>

              {product.attributes.material && (
                <div className={styles["product-details__summary-row"]}>
                  <span>جنس</span>
                  <strong>{product.attributes.material}</strong>
                </div>
              )}

              {product.attributes.model && (
                <div className={styles["product-details__summary-row"]}>
                  <span>مدل</span>
                  <strong>{product.attributes.model}</strong>
                </div>
              )}

              {dimensionsText && (
                <div className={styles["product-details__summary-row"]}>
                  <span>ابعاد</span>
                  <strong>{dimensionsText}</strong>
                </div>
              )}

              {product.productType && (
                <div className={styles["product-details__summary-row"]}>
                  <span>نوع محصول</span>
                  <strong>{product.productType}</strong>
                </div>
              )}

              {category && (
                <div className={styles["product-details__summary-row"]}>
                  <span>دسته‌بندی</span>
                  <strong>{category.title}</strong>
                </div>
              )}

              {audience && (
                <div className={styles["product-details__summary-row"]}>
                  <span>گروه مخاطب</span>
                  <strong>{audience}</strong>
                </div>
              )}
            </div>

            <div className={styles["product-details__notice"]}>
              <span className={styles["product-details__notice-icon"]}>✓</span>

              <p>
                برای مشاهده جزئیات محصول، تصاویر و ویژگی‌های ثبت‌شده را بررسی
                کنید.
              </p>
            </div>
          </section>
        </div>

        {/* توضیحات کامل */}
        <section
          className={styles["product-details__description-section"]}
          aria-labelledby="product-description-title"
        >
          <h2
            id="product-description-title"
            className={styles["product-details__section-title"]}
          >
            توضیحات محصول
          </h2>

          {product.description ? (
            <p className={styles["product-details__description"]}>
              {product.description}
            </p>
          ) : (
            <p className={styles["product-details__empty-description"]}>
              توضیحات بیشتری برای این محصول ثبت نشده است.
            </p>
          )}
        </section>

        {/* برچسب‌ها */}
        {product.tags.length > 0 && (
          <section className={styles["product-details__tags-section"]}>
            <h2 className={styles["product-details__section-title"]}>
              ویژگی‌ها و برچسب‌های محصول
            </h2>

            <div className={styles["product-details__tags"]}>
              {product.tags.map((tag, index) => (
                <span
                  key={`${tag}-${index}`}
                  className={styles["product-details__tag"]}
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>
        )}
      </Container>
    </main>
  );
}
