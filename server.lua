RegisterNetEvent('aypo-notify:server:send', function(target, data)
    local src = source

    if target == 'all' then
        TriggerClientEvent('aypo-notify:client:send', -1, data)
        return
    end

    local id = tonumber(target)
    if not id then
        id = src
    end

    TriggerClientEvent('aypo-notify:client:send', id, data)
end)

exports('NotifyPlayer', function(sourceId, data)
    if not sourceId then return end
    TriggerClientEvent('aypo-notify:client:send', sourceId, data)
end)

exports('NotifyAll', function(data)
    TriggerClientEvent('aypo-notify:client:send', -1, data)
end)
