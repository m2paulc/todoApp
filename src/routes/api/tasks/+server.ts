import { json } from '@sveltejs/kit';
import fs from 'fs/promises';
import path from 'path';
import type { Task } from '../../../types';
import type { RequestHandler } from './$types';

const TASKS_FILE = path.join(process.cwd(), 'data', 'tasks.json');

async function ensureDataDir() {
	const dir = path.dirname(TASKS_FILE);
	try {
		await fs.access(dir);
	} catch {
		await fs.mkdir(dir, { recursive: true });
	}
}

export const GET: RequestHandler = async () => {
	try {
		await ensureDataDir();
		const data = await fs.readFile(TASKS_FILE, 'utf-8');
		return json(JSON.parse(data));
	} catch (error) {
		console.error(error);
		return json([]);
	}
};

export const POST: RequestHandler = async ({ request }) => {
	try {
		await ensureDataDir();
		const tasks: Task[] = await request.json();
		await fs.writeFile(TASKS_FILE, JSON.stringify(tasks, null, 2));
		return json({ success: true });
	} catch (error) {
		console.error(error);
		return json({ success: false, error: String(error) }, { status: 500 });
	}
};
