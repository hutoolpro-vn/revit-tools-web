const SUPABASE_URL = 'https://' + 'qylljasvbnvfexbhforp' + '.supabase.co';
const SUPABASE_KEY = 'sb_publishable_f7M_PwyRZV-pes61O0Ft2Q_160HhBlX';

const toolGrid = document.getElementById("toolGrid");
const toolCount = document.getElementById("toolCount");
const searchInput = document.getElementById("searchInput");

let allTools = [];

async function fetchTools() {
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/tools?select=*&order=created_at.desc`, {
      method: 'GET',
      headers: {
        'apikey': SUPABASE_KEY
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: Không thể truy cập bảng tools`);
    }

    allTools = await response.json();
    renderTools(allTools);
  } catch (error) {
    console.error("Lỗi tải dữ liệu:", error);
    toolCount.textContent = "Lỗi kết nối";
    toolGrid.innerHTML = `<p style="color: #f48771;">Không thể tải danh sách tool (${error.message}). Hãy kiểm tra bảng 'tools' trên Supabase.</p>`;
  }
}

function renderTools(tools) {
  toolCount.textContent = `${tools.length} tools`;
  
  if (tools.length === 0) {
    toolGrid.innerHTML = `<p style="color: var(--text-muted);">Chưa có tool nào được đăng tải. Hãy sang trang Quản trị để thêm mới!</p>`;
    return;
  }

  toolGrid.innerHTML = tools.map(tool => `
    <div class="tool-card">
      <div>
        <div class="tool-meta">
          <span class="revit-ver">${tool.revit_versions || 'Revit'}</span>
          <span>${tool.version || 'v1.0'}</span>
        </div>
        <h3>${tool.name}</h3>
        <p>${tool.description || ''}</p>
      </div>
      <div class="tool-actions">
        <a href="${tool.download_url}" target="_blank" class="btn-download">Tải bộ cài</a>
      </div>
    </div>
  `).join("");
}

searchInput.addEventListener("input", (e) => {
  const keyword = e.target.value.toLowerCase();
  const filtered = allTools.filter(t => 
    (t.name && t.name.toLowerCase().includes(keyword)) || 
    (t.description && t.description.toLowerCase().includes(keyword))
  );
  renderTools(filtered);
});

fetchTools();
