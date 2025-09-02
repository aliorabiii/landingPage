/* const techTopics = [
        {
          title: "Artificial Intelligence",
          description:
            "AI is transforming industries with smart algorithms that learn and adapt.",
          image:
            "https://h2o-digital.com/wp-content/uploads/2024/03/Artificial-Intelligence-and-its-role-in-Web-Design-Nottingham-h2o-digital.jpg",
        },
        {
          title: "Blockchain Technology",
          description:
            "Decentralized ledgers powering cryptocurrencies and secure digital transactions.",
          image:
            "https://www.shutterstock.com/image-photo/blockchain-technology-concept-revolutionizing-industries-600nw-2481711293.jpg",
        },
        {
          title: "Quantum Computing",
          description:
            "Next-gen computing power using principles of quantum mechanics.",
          image:
            "https://media.istockphoto.com/id/2156615862/photo/3d-illustration-of-a-working-quantum-computer-quantum-computing-concept.jpg?s=612x612&w=0&k=20&c=LWM7TJ2Abk_Z1lrzR_KMR819fy0kmqP4dl3xo61cIaM=",
        },
        {
          title: "Internet of Things (IoT)",
          description:
            "Connected devices exchanging data to automate and optimize tasks.",
          image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVhLdL-ePmMpOlK-A8aA85GWbm1PVtJWlGyA&s",
        },
        {
          title: "Cybersecurity",
          description:
            "Protecting systems and data from digital threats and attacks.",
          image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSc5n-Cxa04HP5rC2-lXWJptpfXWPQchvn8ZQ&s",
        },
        {
          title: "Cloud Computing",
          description:
            "On-demand computing services over the internet with scalable resources.",
          image:
            "https://www.turningcloud.com/blog/wp-content/uploads/2021/09/all-about-cloud-computing.jpeg",
        },
        {
          title: "Augmented Reality (AR)",
          description:
            "Blending virtual elements with the real world for enhanced experiences.",
          image:
            "https://www.gpstrategies.com/wp-content/uploads/2023/02/Blog-Viability-AR-VR-mod_02.04.21-web.jpg",
        },
        {
          title: "Machine Learning",
          description:
            "A subset of AI enabling systems to learn from data without being explicitly programmed.",
          image:
            "https://media.istockphoto.com/id/966248982/photo/robot-with-education-hud.jpg?s=612x612&w=0&k=20&c=9eoZYRXNZsuU3edU87PksxN4Us-c9rB6IR7U_IGZ-U8=",
        },
        {
          title: "5G Networks",
          description:
            "The latest generation of mobile networks offering ultra-fast data speeds and low latency.",
          image:
            "https://5ghub.us/wp-content/uploads/2023/03/AdobeStock_252154977-1024x683-1-jpg.webp",
        },
      ];
 */
getData();
let postsProducts=[];
async function getData() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await response.json();
    postsProducts = posts;
    renderPosts(postsProducts.slice(0, 9));
    console.log(posts);
  } catch (error) {
    console.error("Error fetching posts:", error);
  }
}

const postsContainer = document.getElementById("postsContainer");
const searchInput = document.getElementById("searchInput");

function renderPosts(posts) {
  postsContainer.innerHTML = "";

  posts.forEach((post) => {
    const col = document.createElement("div");
    col.className = "col-md-4 mb-4";

    col.innerHTML = `
          <div class="card h-100 shadow-sm">
            <img src="https://picsum.photos/200/150?random=${post.id}" alt="Random Image">
            <div class="card-body">
              <h5 class="card-title">${post.title}</h5>
              <p class="card-text">${post.body}</p>
            </div>
          </div>
        `;

    postsContainer.appendChild(col);
  });

  if (posts.length === 0) {
    postsContainer.innerHTML = `
          <div class="col-12 text-center text-muted">
            <p>No topics found.</p>
          </div>
        `;
  }
}

// Initial render
/* renderPosts(techTopics); */

// Filter on keyup
searchInput.addEventListener("keyup", () => {
  const keyword = searchInput.value.toLowerCase();
  const filtered = techTopics.filter(
    (topic) =>
      topic.title.toLowerCase().includes(keyword) ||
      topic.description.toLowerCase().includes(keyword)
  );
  renderPosts(filtered);
});
