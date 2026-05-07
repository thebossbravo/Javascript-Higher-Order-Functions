//Higher Order Functions

//A higher order function is a function that does at least one of the following:
//1. Takes one or more functions as arguments (i.e., procedural parameters)
//2. Returns a function as its result

//forEach() method executes a provided function once for each array element.

import { posts } from './posts.js';

 posts.forEach((post) => {
    console.log(post);
});  
console.clear();

const filteredPosts = posts.filter((post) => {
    return post.userId === 5;
});
console.log(filteredPosts);

console.clear();

const mappedPosts = filteredPosts.map((post) => {
    return post.id * 10;
});

console.log(mappedPosts);


