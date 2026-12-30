<script lang="ts">
	import { Table, type TableColumn } from '@sveltier/ui';

	type Product = {
		name: string;
		category: string;
		stock: number;
		cost: number;
		price: number;
		trend: number;
	};

	const PRODUCTS: Product[] = [
		{ name: 'Oak desk', category: 'Furniture', stock: 12, cost: 182, price: 340, trend: 1.2 },
		{ name: 'Reading lamp', category: 'Lighting', stock: 40, cost: 21, price: 58, trend: -0.4 },
		{ name: 'Wool rug', category: 'Textiles', stock: 65, cost: 74, price: 149, trend: 2.9 }
	];

	// Below 600px of its box, each row is a block: the product, its trend and its price on the
	// first line, the category under the product, the cost left out, and every other column as
	// its label and value.
	const columns: TableColumn<Product>[] = [
		{ key: 'name', label: 'Product', rowHeader: true, sort: true },
		{ key: 'category', label: 'Category', stack: 'secondary' },
		{ key: 'stock', label: 'In stock', sort: true },
		{ key: 'cost', label: 'Cost', stack: 'hidden', format: (cost) => cost.toFixed(2) },
		{
			id: 'margin',
			label: 'Margin',
			value: (product) => 1 - product.cost / product.price,
			format: (margin: number) => `${Math.round(margin * 100)}%`
		},
		{
			key: 'trend',
			label: 'Trend',
			stack: 'primary',
			sort: true,
			format: (trend) => `${trend > 0 ? '+' : ''}${trend.toFixed(1)}%`
		},
		{
			key: 'price',
			label: 'Price',
			stack: 'primary',
			sort: true,
			format: (price) => price.toFixed(2)
		}
	];
</script>

<Table caption="Products" {columns} items={PRODUCTS} itemKey="name" stack="sm" />
