const JobPost = title=>({
    title: title,
})

class JobSeeker {
    constructor(name) {
        this.name = name;
    }
    notify(JobPost) {
        console.log(`${this.name} is notified for ${JobPost.title}`);
    }
}

class JobBoard {
    constructor() {
        this.subscribers = [];
    }
    subscribe(JobSeeker){
        this.subscribers.push(JobSeeker);
    }
    addJob(Jobpost) {
        this.subscribers.forEach(subscriber => {
            subscriber.notify(Jobpost);
        })
    }
}

const jonDoe = new JobSeeker('John Doe')
const janeDoe = new JobSeeker('Jane Doe')
const kaneDoe = new JobSeeker('Kane Doe')

// Create publisher and attach subscribers
const jobBoard = new JobBoard()
jobBoard.subscribe(jonDoe)
jobBoard.subscribe(janeDoe)

// Add a new job and see if subscribers get notified
jobBoard.addJob(JobPost('Software Engineer'))