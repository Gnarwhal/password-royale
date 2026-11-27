const missingVariables: string[] = [];
const variables: {
	name: string;
	value: string | number | boolean | undefined;
	isSecret: boolean;
}[] = [];

const redactSecret = (value: string | number | undefined | boolean): string => {
	const stringValue = (value ?? '').toString();
	if (stringValue.length <= 4) return '********';
	const last4 = stringValue.slice(-4);
	return `****${last4}`;
};

export function variable(
	name: string,
	options?: { required?: false; secret?: boolean },
): string | undefined;
export function variable(
	name: string,
	options: { required: true; secret?: boolean },
): string;
export function variable(
	name: string,
	options: { type: 'number'; required: true; secret?: boolean },
): number;
export function variable(
	name: string,
	options: { type: 'number'; secret?: boolean },
): number | undefined;
export function variable(
	name: string,
	options: { type: 'boolean'; secret?: boolean },
): boolean;
export function variable(
	name: string,
	options: {
		required?: boolean;
		type?: 'number' | 'boolean';
		secret?: boolean;
	} = {},
): string | number | boolean | undefined {
	const rawValue = process.env[name];
	const value =
		options.type === 'boolean'
			? rawValue === 'true'
			: rawValue == null
				? undefined
				: options.type === 'number'
					? Number(rawValue)
					: rawValue;
	if (options.required === true && value == null) {
		missingVariables.push(name);
	}
	variables.push({ name, value, isSecret: options.secret === true });
	return value;
}

export const checkVariables = () => {
	if (missingVariables.isEmpty()) {
		console.log(
			'Variables:\n' +
				variables
					.filter(({ value }) => value != null)
					.map(
						({ name, value, isSecret }) =>
							`${name}=${isSecret ? redactSecret(value) : (value ?? '')}`,
					)
					.join('\n'),
		);
	} else {
		console.error(
			`App will not start. Missing required variables:\n` +
				missingVariables.join('\n'),
		);

		process.exit(2);
	}
};
