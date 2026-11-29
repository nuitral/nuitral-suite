import {Preset} from 'xeerpe'
import styles from './page.module.scss'

const background = new Preset('carbon').toStyle()

export default function Home() {
	return (
		<main className={styles.page} style={background}>
			<h1 className={styles.name}>nuitral</h1>
			<p className={styles.description}>
				UI suite for web components, React, Vue and Angular
			</p>
			<p className={styles.status}>
				The documentation is under construction.
			</p>
			<footer className={styles.credit}>
				Background made with{' '}
				<a href="https://xeerpe.io/" target="_blank" rel="noopener">
					xeerpe
				</a>
			</footer>
		</main>
	)
}
