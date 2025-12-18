const mongoose = require('mongoose');


const issueSchema = new mongoose.Schema({
name: String,
location: String,
category: {
type: String,
enum: ['Road', 'Water', 'Electricity', 'Garbage', 'Other']
},
description: String,
status: {
type: String,
default: 'Pending',
enum: ['Pending', 'In Progress', 'Resolved']
},
priority: {
type: String,
default: 'Medium',
enum: ['Low', 'Medium', 'High']
},
createdAt: {
type: Date,
default: Date.now
}
}, { timestamps: true });


module.exports = mongoose.model('Issue', issueSchema);