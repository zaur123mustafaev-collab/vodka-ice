import { state } from './state'

/** Only the Linux package is still updated from the releases page. Vodka Ice for Windows is built here. */
export function linuxArchive(): boolean {
  return !!state.boot.platform?.archive.endsWith('.tar.gz')
}
