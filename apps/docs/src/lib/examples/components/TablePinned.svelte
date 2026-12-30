<script lang="ts">
	import { Table, type TableColumn } from '@sveltier/ui';

	type Region = {
		name: string;
		requests: number;
		errors: number;
		median: number;
		slowest: number;
		uptime: number;
	};

	const REGIONS: Region[] = [
		{ name: 'Frankfurt', requests: 4.2, errors: 0.02, median: 38, slowest: 212, uptime: 99.99 },
		{ name: 'Singapore', requests: 2.8, errors: 0.15, median: 46, slowest: 340, uptime: 99.95 },
		{ name: 'Virginia', requests: 6.1, errors: 0.04, median: 31, slowest: 188, uptime: 99.98 }
	];

	// The region names each row, and stays in view while the figures scroll across a narrow screen.
	const columns: TableColumn<Region>[] = [
		{ key: 'name', label: 'Region', rowHeader: true, pinned: true },
		{ key: 'requests', label: 'Requests', format: (requests) => `${requests.toFixed(1)}M` },
		{ key: 'errors', label: 'Errors', format: (errors) => `${errors.toFixed(2)}%` },
		{ key: 'median', label: 'Median', format: (ms) => `${ms} ms` },
		{ key: 'slowest', label: 'Slowest', format: (ms) => `${ms} ms` },
		{
			id: 'gap',
			label: 'Gap',
			value: (region) => region.slowest - region.median,
			format: (ms: number) => `${ms} ms`
		},
		{ key: 'uptime', label: 'Uptime', format: (uptime) => `${uptime.toFixed(2)}%` }
	];
</script>

<Table caption="Regions" {columns} items={REGIONS} itemKey="name" />
