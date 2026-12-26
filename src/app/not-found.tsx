import { CurrentPath } from '@/components/CurrentPath';
import { ErrorMessage } from '@/components/ErrorMessage';

export const metadata = { title: '404 not found' };

export default function NotFound() {
	return (
		<ErrorMessage code={404} title="This page doesn’t exist. The models are fine, though.">
			<CurrentPath />: no such file or directory
		</ErrorMessage>
	);
}
