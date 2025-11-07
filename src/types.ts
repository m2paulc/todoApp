export type Task = {
	id: string;
	title: string;
	isCompleted: boolean;
};

export type Filter = 'all' | 'todo' | 'completed';
