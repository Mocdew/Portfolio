import { Home } from '@/components/home/Home';
import { postTag, type View } from '@/lib/data/home';
import { pageMetadata } from '@/lib/metadata';
import { getPosts } from '@/lib/posts';

export const metadata = pageMetadata({ path: '/' });

export default function HomePage() {
	const posts = getPosts();
	// The three newest for each view.
	const latest = (view: View) =>
		posts.filter((post) => view === 'all' || post.tags.includes(postTag[view])).slice(0, 3);

	return (
		<Home
			posts={{
				all: latest('all'),
				credit: latest('credit'),
				payments: latest('payments'),
				fraud: latest('fraud')
			}}
		/>
	);
}
