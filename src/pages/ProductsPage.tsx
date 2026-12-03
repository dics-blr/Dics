import * as React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SearchX } from 'lucide-react';
import { PageBanner, ProductCard } from '../components/Blocks';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/FormPrimitives';
import { ALL_BRAND_NAMES, ALL_PRODUCTS, TOP_CATEGORIES, searchProducts } from '../lib/catalog';

const PAGE_SIZE = 24;
const SELECT_CLASS =
  'h-10 w-full rounded-md border border-input bg-card px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get('q') ?? undefined;
  const brand = searchParams.get('brand') ?? undefined;
  const category = searchParams.get('category') ?? undefined;
  const rawPage = Number(searchParams.get('page') ?? '1');
  const page = Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) : 1;

  const [queryInput, setQueryInput] = React.useState(q ?? '');
  React.useEffect(() => {
    setQueryInput(q ?? '');
  }, [q]);

  const results = React.useMemo(
    () => searchProducts({ q, brand, category }),
    [q, brand, category]
  );

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = results.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const updateFilters = (patch: {
    q?: string;
    brand?: string;
    category?: string;
    page?: number;
  }) => {
    const next = new URLSearchParams(searchParams);
    if ('q' in patch) {
      if (patch.q) next.set('q', patch.q);
      else next.delete('q');
    }
    if ('brand' in patch) {
      if (patch.brand) next.set('brand', patch.brand);
      else next.delete('brand');
    }
    if ('category' in patch) {
      if (patch.category) next.set('category', patch.category);
      else next.delete('category');
    }
    if (patch.page && patch.page > 1) {
      next.set('page', String(patch.page));
    } else {
      next.delete('page');
    }
    setSearchParams(next, { preventScrollReset: true });
  };

  const clearFilters = () => {
    setQueryInput('');
    setSearchParams(new URLSearchParams(), { preventScrollReset: true });
  };

  return (
    <>
      <PageBanner
        title="Product catalogue"
        eyebrow={`${ALL_PRODUCTS.length} products`}
        crumbs={[{ label: 'Products' }]}
        image="/assets/site/control-panel-CxcYhvQg.jpg"
        imageAlt="Automation engineer inspecting PLC, drives and control panel components"
        imageFit="cover"
        intro="Search by model or series, or filter by category and manufacturer. Every product page has a Request a Quote option."
      />

      <section className="container-site py-12">
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            updateFilters({ q: queryInput.trim() || undefined });
          }}
          className="grid gap-3 rounded-lg border border-border bg-card p-4 shadow-card md:grid-cols-[1fr_14rem_14rem_auto]"
        >
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <label htmlFor="q" className="sr-only">
              Search products
            </label>
            <Input
              id="q"
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              placeholder="Search model, series or keyword (e.g. E3Z, FRENIC, timer)"
              className="h-10 pl-9"
            />
          </div>

          <div>
            <label htmlFor="cat" className="sr-only">
              Category
            </label>
            <select
              id="cat"
              className={SELECT_CLASS}
              value={category ?? ''}
              onChange={(e) =>
                updateFilters({ category: e.target.value || undefined })
              }
            >
              <option value="">All categories</option>
              {TOP_CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="brand" className="sr-only">
              Manufacturer
            </label>
            <select
              id="brand"
              className={SELECT_CLASS}
              value={brand ?? ''}
              onChange={(e) =>
                updateFilters({ brand: e.target.value || undefined })
              }
            >
              <option value="">All manufacturers</option>
              {ALL_BRAND_NAMES.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <Button type="submit" size="lg" className="h-10">
            Search
          </Button>
        </form>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
          <p aria-live="polite">
            <span className="font-semibold text-navy">{results.length}</span> products
            {q && (
              <>
                {' '}
                matching &ldquo;{q}&rdquo;
              </>
            )}
          </p>
          {(q || brand || category) && (
            <button
              type="button"
              onClick={clearFilters}
              className="font-semibold text-primary hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>

        {pageItems.length === 0 ? (
          <div className="mt-10 rounded-lg border border-dashed border-border bg-tech p-12 text-center">
            <SearchX
              className="mx-auto h-10 w-10 text-muted-foreground"
              aria-hidden="true"
            />
            <h2 className="mt-4 text-xl font-semibold">No products found</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              Try a shorter model number, remove a filter, or send us your
              requirement — many parts are available on request even if they
              aren&apos;t listed.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button variant="outline" onClick={clearFilters}>
                Clear filters
              </Button>
              <Button asChild>
                <Link to="/request-a-quote">Send a requirement</Link>
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {pageItems.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <nav
            aria-label="Pagination"
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
          >
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage <= 1}
              onClick={() => updateFilters({ page: currentPage - 1 })}
            >
              Previous
            </Button>
            <span className="min-w-[6rem] px-3 text-center text-sm text-muted-foreground">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage >= totalPages}
              onClick={() => updateFilters({ page: currentPage + 1 })}
            >
              Next
            </Button>
          </nav>
        )}
      </section>
    </>
  );
}
