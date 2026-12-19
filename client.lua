local function sendNotify(data)
    if type(data) == 'string' then
        data = { message = data }
    end

    if not data or not data.message or data.message == '' then
        return
    end

    local kind = data.type or 'info'
    local preset = Config.Types[kind] or Config.Types.info

    SendNUIMessage({
        action = 'notify',
        payload = {
            id = ('%s-%s'):format(GetGameTimer(), math.random(1000, 9999)),
            title = data.title or preset.label,
            message = tostring(data.message),
            type = kind,
            accent = data.accent or preset.accent,
            duration = tonumber(data.duration) or Config.DefaultDuration,
            position = data.position or Config.Position,
            sound = data.sound ~= nil and data.sound or Config.PlaySound,
            volume = Config.SoundVolume,
            maxVisible = Config.MaxVisible
        }
    })
end

exports('Notify', sendNotify)

RegisterNetEvent('aypo-notify:client:send', function(data)
    sendNotify(data)
end)

-- quick test command for local setups
RegisterCommand('notifytest', function(_, args)
    local kind = args[1] or 'info'
    sendNotify({
        title = 'Test',
        message = 'Sample notification from aypo-notify.',
        type = kind
    })
end, false)
