import PropTypes from 'prop-types'

/** Keeps a lazy section's id reserved until its chunk resolves. */
const SectionPlaceholder = ({ id }) => (
  <div id={id} className="w-full" aria-hidden="true" />
)

SectionPlaceholder.propTypes = {
  id: PropTypes.string,
}

export default SectionPlaceholder
