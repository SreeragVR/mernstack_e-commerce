module.exports = () => {
  process.on('uncaughtException', (err) => {
    console.error('UNCAUGHT EXCEPTION')
    console.error(err.name, err.message)
    process.exit(1)
  })

  process.on('unhandledRejection', (err) => {
    console.error('UNHANDLED REJECTION')
    console.error(err.name, err.message)
    process.exit(1)
  })

}