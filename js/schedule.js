document.addEventListener('DOMContentLoaded', function() {
    let scheduleData = {};
    
    function loadScheduleFromXML() {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', 'gym-data.xml', true);
        xhr.onreadystatechange = function() {
            if (xhr.readyState === 4 && xhr.status === 200) {
                parseXML(xhr.responseXML);
            } else if (xhr.readyState === 4) {
                useDefaultData();
            }
        };
        xhr.send();
    }
    
    function parseXML(xml) {
        const days = xml.getElementsByTagName('day');
        for (let i = 0; i < days.length; i++) {
            const dayName = days[i].getAttribute('name');
            const dayRu = days[i].getAttribute('ru');
            scheduleData[dayName] = { name: dayRu, classes: [] };
            const classes = days[i].getElementsByTagName('class');
            for (let j = 0; j < classes.length; j++) {
                scheduleData[dayName].classes.push({
                    time: classes[j].getAttribute('time'),
                    name: classes[j].getAttribute('name'),
                    trainer: classes[j].getAttribute('trainer')
                });
            }
        }
        displayFullSchedule();
    }
    

    
    function displayFullSchedule() {
        const scheduleContent = document.querySelector('.schedule-content');
        let html = '<table class="schedule-table"><thead><tr><th>День</th><th>Время</th><th>Занятие</th><th>Тренер</th></tr></thead><tbody>';
        
        const daysOrder = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
        
        for (let i = 0; i < daysOrder.length; i++) {
            const dayKey = daysOrder[i];
            const day = scheduleData[dayKey];
            if (day && day.classes.length > 0) {
                const firstClass = true;
                for (let j = 0; j < day.classes.length; j++) {
                    const cls = day.classes[j];
                    html += `<tr>`;
                    if (j === 0) {
                        html += `<td rowspan="${day.classes.length}"><strong>${day.name}</strong></td>`;
                    }
                    html += `
                        <td>${cls.time}</td>
                        <td><strong>${cls.name}</strong></td>
                        <td><span class="trainer-badge">${cls.trainer}</span></td>
                    </tr>`;
                }
            } else {
                html += `<tr>
                    <td><strong>${day ? day.name : 'День'}</strong></td>
                    <td colspan="3">Нет занятий</td>
                </tr>`;
            }
        }
        
        html += '</tbody></table>';
        scheduleContent.innerHTML = html;
    }
    
    const personalBtn = document.getElementById('personalBtn');
    if (personalBtn) {
        personalBtn.addEventListener('click', () => {
            window.location.href = 'contacts.html';
        });
    }
    
    loadScheduleFromXML();
});