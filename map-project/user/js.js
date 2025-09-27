

    const sidebar = document.getElementById('sidebar');
    const toggleSidebar = document.getElementById('toggleSidebar');
    const closeSidebar = document.getElementById('closeSidebar');
    const tabUserInfo = document.getElementById('tabUserInfo');
    const tabMap = document.getElementById('tabMap');
    const tabContentUserInfo = document.getElementById('tabContentUserInfo');
    const tabContentMap = document.getElementById('tabContentMap');

    // Toggle sidebar
    toggleSidebar.addEventListener('click', () => {
      sidebar.classList.toggle('-translate-x-full');
    });

    closeSidebar.addEventListener('click', () => {
      sidebar.classList.add('-translate-x-full');
    });

    // Tab switching
    tabUserInfo.addEventListener('click', () => {
      tabContentUserInfo.classList.remove('hidden');
      tabContentMap.classList.add('hidden');
      tabUserInfo.classList.add('bg-blue-600');
      tabUserInfo.classList.remove('bg-gray-800');
      tabMap.classList.remove('bg-blue-600');
      tabMap.classList.add('bg-gray-800');
    });

    tabMap.addEventListener('click', () => {
      tabContentUserInfo.classList.add('hidden');
      tabContentMap.classList.remove('hidden');
      tabMap.classList.add('bg-blue-600');
      tabMap.classList.remove('bg-gray-800');
      tabUserInfo.classList.remove('bg-blue-600');
      tabUserInfo.classList.add('bg-gray-800');
    });

    // Load session data
    const name = sessionStorage.getItem('name') || 'N/A';
    const email = sessionStorage.getItem('email') || 'N/A';
    const uid = sessionStorage.getItem('uid') || 'N/A';

    document.getElementById('userNameSidebar').textContent = name;
    document.getElementById('userNameHeader').textContent = name;
    document.getElementById('userEmail').textContent = email;
    document.getElementById('userUid').textContent = uid;

    // Load feather icons
    feather.replace();
