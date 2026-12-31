const slug = (text: string) => text.replace(/[^\w]+/g, '-').replace(/^-|-$/g, '');

/** The anchor of a row of an API table, from the table's label and the row's name. */
export const rowId = (table: string, name: string): string =>
	`${slug(table.toLowerCase())}-${slug(name)}`;
