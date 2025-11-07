// Create data loader

import type { Task } from '../types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch }) => {
	try {
		const response = await fetch('/api/tasks');
		const tasks: Task[] = await response.json();
		return { tasks };
	} catch (error) {
		console.error(error);
		return { tasks: [] };
	}
};
