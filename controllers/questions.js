const Listing = require('../models/listing')

const create = async (req, res) => {
    const foundListing = await Listing.findById(req.params.listingId).populate('owner', 'username')
    let userHasFavorited = false
   
    if (!foundListing) {
        return res.render('error.ejs', { message: 'Listing not found.' })
    }
    req.body.author = req.session.user._id
    foundListing.questions.push(req.body)
    foundListing.save()
    res.redirect(`/listings/${req.params.listingId}`)
}

module.exports = {
    create,
}