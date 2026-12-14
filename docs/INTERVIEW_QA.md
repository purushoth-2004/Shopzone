# ShopZone — HR & Technical Interview Questions

## HR / Project questions
**1. Tell me about your project.**  
ShopZone is a multi-vendor e-commerce marketplace. Customers browse and order products, sellers manage their own listings, and admins approve sellers and products.

**2. Why did you choose this project?**  
It demonstrates a real-world workflow with multiple user roles, authentication, product management, database operations and order processing.

**3. Why MERN?**  
The stack uses JavaScript across frontend and backend. React supports reusable UI components, Express and Node build APIs, and MongoDB stores flexible document data.

**4. What was your role?**  
I designed and implemented the frontend pages, backend REST APIs, MongoDB models, authentication and role-based marketplace workflows.

**5. What challenges did you face?**  
Connecting frontend and backend, configuring MongoDB environment variables, protecting role-specific routes and handling seller approval/product moderation.

**6. What would you improve next?**  
Integrate a payment provider, shipping APIs, image storage, automated tests, stronger validation, observability and deployment security.

## MERN technical questions
**7. What is MongoDB?**  
A NoSQL document database that stores BSON documents in collections.

**8. What is Mongoose?**  
An ODM library that provides schemas, models, validation and query helpers for MongoDB in Node.js.

**9. What is Node.js?**  
A JavaScript runtime built on the V8 engine that can run JavaScript outside a browser.

**10. What is Express.js?**  
A minimal web framework for Node.js used to build HTTP servers and APIs.

**11. What is React?**  
A JavaScript library for building component-based user interfaces.

**12. What is Vite?**  
A frontend build tool and development server that provides fast development feedback.

**13. What is an API?**  
An interface that allows software systems to communicate.

**14. What is REST?**  
An architectural style for designing web APIs around resources and HTTP methods.

**15. Explain CRUD.**  
Create, Read, Update and Delete.

**16. What is middleware?**  
A function that runs during the request-response cycle and can inspect or modify the request, response or call the next function.

**17. What is JWT?**  
JSON Web Token, a signed token often used to carry authentication claims.

**18. Authentication vs authorization?**  
Authentication verifies identity; authorization checks permissions.

**19. Why hash passwords?**  
To avoid storing readable passwords. This project uses bcryptjs with a salt.

**20. What is a MongoDB collection?**  
A group of documents, broadly similar to a relational database table.

**21. What is a document?**  
A BSON record containing fields and values.

**22. What is useState?**  
A React Hook for storing component state.

**23. What is useEffect?**  
A React Hook for synchronizing a component with external systems, such as fetching data.

**24. What is Context API?**  
A React feature for sharing values across components without passing props through every level.

**25. What is CORS?**  
A browser security mechanism that controls which origins can access a server's resources.

**26. What is an environment variable?**  
Configuration stored outside source code, such as database URI and JWT secret.

**27. What does HTTP 401 mean?**  
Authentication is missing or invalid.

**28. What does HTTP 403 mean?**  
The user is authenticated but does not have permission.

**29. What does HTTP 404 mean?**  
The requested resource or route was not found.

**30. What is the difference between GET and POST?**  
GET retrieves data; POST submits data or creates a resource.

## Be honest in interviews
Current MVP uses Cash on Delivery only. Do not claim that online payment, real courier tracking, refunds, seller payouts or production-grade security have been integrated unless you implement and test them.
